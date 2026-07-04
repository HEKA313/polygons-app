from django.contrib.gis import admin
from .models import Polygon, RejectedPolygon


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


@admin.register(RejectedPolygon)
class RejectedPolygonAdmin(admin.ModelAdmin):
	list_display = (
		"id",
		"name",
		"reason",
		"created_at",
	)

	search_fields = ["id", "name", "reason"]

	list_filter = (
		"reason",
		"created_at",
	)
