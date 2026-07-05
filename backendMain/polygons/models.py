from django.conf import settings
from django.contrib.gis.db import models


class Polygon(models.Model):
	name = models.CharField(max_length=255)
	polygon = models.PolygonField()
	crosses_antimeridian = models.BooleanField(default=False)

	users = models.ManyToManyField(
		settings.AUTH_USER_MODEL,
		through='PolygonUser',
		through_fields=('polygon', 'user'),
		related_name='assigned_polygons',
		blank=True,
	)

	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	def __str__(self):
		return self.name


class PolygonUser(models.Model):
	polygon = models.ForeignKey(
		Polygon,
		on_delete=models.CASCADE,
		related_name='polygon_users',
	)

	user = models.ForeignKey(
		settings.AUTH_USER_MODEL,
		on_delete=models.CASCADE,
		related_name='polygon_users',
	)

	assigned_by = models.ForeignKey(
		settings.AUTH_USER_MODEL,
		on_delete=models.SET_NULL,
		null=True,
		blank=True,
		related_name="polygon_assignments_created",
	)

	assigned_by_username = models.CharField(
		max_length=150,
		blank=True,
	)

	created_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		constraints = [
			models.UniqueConstraint(
				fields=['polygon', 'user'],
				name="unique_polygon_user_assignment",
			)
		]

	def __str__(self):
		return f"{self.polygon.name} -> {self.user.username}"

class RejectedPolygon(models.Model):
	name = models.CharField(max_length=255)
	polygon = models.PolygonField(srid=4326)
	reason = models.TextField()
	intersections = models.JSONField(default=list)
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self):
		return f"Rejected {self.name}"
