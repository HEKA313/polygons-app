from django.contrib.gis.db import models


class ExistingPolygon(models.Model):
	id = models.AutoField(primary_key=True)
	name = models.TextField(max_length=255)
	polygon = models.PolygonField(srid=4326)
	crosses_antimeridian = models.BooleanField(default=False)
	created_at = models.DateTimeField()
	updated_at = models.DateTimeField()

	class Meta:
		managed = False
		db_table = 'polygons_polygon'

	def __str__(self):
		return self.name
