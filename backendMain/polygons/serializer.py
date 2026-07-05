from django.contrib.gis.geos import GEOSGeometry
from django.contrib.gis.geos.error import GEOSException
from rest_framework import serializers
from drf_spectacular.utils import extend_schema_field
from drf_spectacular.types import OpenApiTypes

from .models import Polygon, RejectedPolygon
from .services import normalize_polygon
from .checker_client import check_polygon_intersections


class PolygonsSerializer(serializers.ModelSerializer):
	polygon = serializers.CharField(
		error_messages={
			"blank": "Полигон не может быть пустым",
			"required": "Полигон обязателен",
			"null": "Полигон не может быть пустым",
		}
	)

	class Meta:
		model = Polygon
		fields = '__all__'

		read_only_fields = (
			'id',
			'crosses_antimeridian',
			'created_at',
			'updated_at',
		)
	@extend_schema_field(OpenApiTypes.STR)
	def validate_polygon(self, value):
		try:
			geom = GEOSGeometry(value.strip(), srid=4326)
		except (ValueError, GEOSException):
			raise serializers.ValidationError(
				"Некорректный формат полигона. Пример: POLYGON((30 60, 31 60, 31 61, 30 60))")

		if geom.empty:
			raise serializers.ValidationError("Полигон не может быть пустым")

		if geom.geom_type != "Polygon":
			raise serializers.ValidationError(f"Полигон должен быть в формате POLYGON {geom.valid_reason}")

		if not geom.simple:
			raise serializers.ValidationError(f"Полигон самопересекается (не является простым) {geom.valid_reason}")

		if not geom.valid:
			raise serializers.ValidationError(f"Полигон геометрически некорректный {geom.valid_reason}")

		if len(geom.coords[0]) < 4:
			raise serializers.ValidationError("Полигон должен содержать минимум 3 точки и быть замкнутым")

		for _, lat in geom.coords[0]:
			if lat < -90 or lat > 90:
				raise serializers.ValidationError("Широта должна быть в диапазоне от -90 до 90")

		normed_geom, crosses_antimeridian = normalize_polygon(geom)

		self._crosses_antimeridian = crosses_antimeridian

		return normed_geom

	def create(self, validated_data):
		validated_data['crosses_antimeridian'] = getattr(self, '_crosses_antimeridian', False)

		name = validated_data['name']
		polygon = validated_data['polygon']

		if Polygon.objects.filter(polygon__equals=polygon).exists():
			raise serializers.ValidationError(
				{
					"polygon": "Такой полигон уже существует"
				}
			)

		if RejectedPolygon.objects.filter(polygon__equals=polygon).exists():
			raise serializers.ValidationError(
				{
					"polygon": "Такой полигон уже есть в таблице отклонённых полигонов"
				}
			)

		checker_result = check_polygon_intersections(
			name=name,
			polygon=polygon,
		)

		# intersections = checker_result.get('intersections', [])

		if not checker_result["valid"]:
			RejectedPolygon.objects.create(
				name=name,
				polygon=polygon,
				reason="Полигон пересекается с уже существующим",
				intersections=checker_result['intersections'],
			)

			raise serializers.ValidationError(
				{
					"polygon": "Полигон пересекается с уже существующим",
					"intersections": checker_result["intersections"],
				}
			)

		return super().create(validated_data)

	def update(self, instance, validated_data):
		if "polygon" in validated_data:
			validated_data['crosses_antimeridian'] = getattr(
				self,
				'_crosses_antimeridian',
				instance.crosses_antimeridian,
			)

		return super().update(instance, validated_data)


class RejectedPolygonSerializer(serializers.ModelSerializer):
	polygon = serializers.CharField(read_only=True)

	class Meta:
		model = RejectedPolygon
		fields = '__all__'
