from rest_framework import serializers
from .models import Polygon


class PolygonsSerializer(serializers.ModelSerializer):
	class Meta:
		model = Polygon
		fields = '__all__'

		read_only_fields = (
			'id',
			'created_at',
			'updated_at',
		)
