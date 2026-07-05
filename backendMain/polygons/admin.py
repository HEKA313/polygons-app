from django.contrib.gis import admin

from .models import Polygon, PolygonUser, RejectedPolygon


class PolygonUserInline(admin.TabularInline):
	model = PolygonUser
	extra = 1
	fields = (
		"user",
		"assigned_by",
		"assigned_by_username",
		"created_at",
	)
	readonly_fields = (
		"assigned_by_username",
		"created_at",
	)


@admin.register(Polygon)
class PolygonAdmin(admin.GISModelAdmin):
	list_display = (
		"id",
		"name",
		"crosses_antimeridian",
		"created_at",
		"updated_at",
	)

	search_fields = (
		"name",
	)

	list_filter = (
		"crosses_antimeridian",
		"created_at",
	)

	inlines = (
		PolygonUserInline,
	)

	def save_formset(self, request, form, formset, change):
		instances = formset.save(commit=False)

		for instance in instances:
			if isinstance(instance, PolygonUser):
				if not instance.assigned_by:
					instance.assigned_by = request.user

				if not instance.assigned_by_username:
					instance.assigned_by_username = request.user.username

			instance.save()

		formset.save_m2m()


@admin.register(PolygonUser)
class PolygonUserAdmin(admin.ModelAdmin):
	list_display = (
		"id",
		"polygon",
		"user",
		"assigned_by",
		"assigned_by_username",
		"created_at",
	)

	search_fields = (
		"polygon__name",
		"user__username",
		"assigned_by_username",
	)

	list_filter = (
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

	search_fields = (
		"name",
		"reason",
	)

	list_filter = (
		"created_at",
	)