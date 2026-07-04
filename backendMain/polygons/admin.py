from django.contrib.gis import admin
from .models import Polygon


@admin.register(Polygon)
class PolygonAdmin(admin.ModelAdmin):
	list_display = (
		"id",
		"name",
		"crosses_antimeridian",
		"created_at",
		"updated_at",
	)

	search_fields = ["id", "name"]

	list_filter = (
		"crosses_antimeridian",
		"created_at",
	)
