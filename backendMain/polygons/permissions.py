from rest_framework import permissions


class PolygonPermission(permissions.BasePermission):
	def has_permission(self, request, view):
		if not request.user or not request.user.is_authenticated:
			return False

		if request.user.is_staff or request.user.is_superuser:
			return True

		if view.action in ("list", "retrieve", "create"):
			return True

		return False


class RejectedPolygonPermission(permissions.BasePermission):
	def has_permission(self, request, view):
		if not request.user or not request.user.is_authenticated:
			return False

		if request.user.is_staff or request.user.is_superuser:
			return True

		if view.action in ("list", "retrieve"):
			return True

		return False
