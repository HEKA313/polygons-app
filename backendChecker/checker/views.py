from django.contrib.gis.geos import GEOSGeometry
from django.contrib.gis.geos.error import GEOSException
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import ExistingPolygon


@api_view(['POST'])
def checker_intersections(request):
	polygon_value = request.data['polygon']

	if not polygon_value:
		return Response(
			{
				'error': 'Полигон обязателен',
			},
			status=status.HTTP_400_BAD_REQUEST
		)

	try:
		new_polygon = GEOSGeometry(polygon_value, srid=4326)
	except (ValueError, GEOSException):
		return Response(
			{
				'error': "Некорректный формат полигона. Пример: POLYGON((30 60, 31 60, 31 61, 30 60))",
			},
			status=status.HTTP_400_BAD_REQUEST
		)

	if new_polygon.geom_type != 'Polygon':
		return Response(
			{
				'error': "Геометрия должна быть Polygon",
			},
			status=status.HTTP_400_BAD_REQUEST
		)

	if new_polygon.empty:
		return Response(
			{
				'error': "Полигон не может быть пустым",
			},
			status=status.HTTP_400_BAD_REQUEST
		)

	if not new_polygon.valid:
		return Response(
			{
				'error': f"Полигон геометрически некорректный {new_polygon.valid_reason}",
			},
			status=status.HTTP_400_BAD_REQUEST
		)

	intersection = []

	existing_polygons = ExistingPolygon.objects.filter(
		polygon__intersects=new_polygon,
	)

	for existing_polygon in existing_polygons:
		intersect_geom = new_polygon.intersection(existing_polygon.polygon)

		if intersect_geom.empty:
			continue

		intersection.append(
			{
				"id": existing_polygon.id,
				"name": existing_polygon.name,
				"polygon": existing_polygon.polygon.wkt,
				"intersects": intersect_geom.wkt,
			}
		)

	return Response(
		{
			'valid': len(intersection) == 0,
			'intersections': intersection,
		}
	)
