from django.contrib.gis.db import models


class Polygon(models.Model):
	name = models.CharField(max_length=255)
	polygon = models.PolygonField()
	crosses_antimeridian = models.BooleanField(default=False)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

class RejectedPolygon(models.Model):
	name = models.CharField(max_length=255)
	polygon = models.PolygonField(srid=4326)
	reason = models.TextField()
	intersections = models.JSONField(default=list)
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self):
		return f"Rejected {self.name}"