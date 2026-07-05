from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import ModelViewSet
from rest_framework_simplejwt.authentication import JWTAuthentication

from .models import Polygon, PolygonUser, RejectedPolygon
from .serializer import PolygonsSerializer, RejectedPolygonSerializer
from .permissions import PolygonPermission, RejectedPolygonPermission

User = get_user_model()


class PolygonsViewSet(ModelViewSet):
	serializer_class = PolygonsSerializer
	authentication_classes = (JWTAuthentication,)
	permission_classes = (PolygonPermission,)

	def get_queryset(self):
		user = self.request.user

		if user.is_staff or user.is_superuser:
			return Polygon.objects.all().order_by('-created_at')

		return Polygon.objects.filter(
			users=user,
		).distinct().order_by('-created_at')

	@action(detail=True, methods=['post'], url_path='assign-users')
	def assign_users(self, request, pk=None):
		if not request.user.is_staff and not request.user.is_superuser:
			return Response(
				{
					"detail": "Только admin может назначать полигоны пользователям",
				},
				status=status.HTTP_403_FORBIDDEN,
			)

		polygon = self.get_object()
		user_ids = request.data.get('user_ids', [])

		if not isinstance(user_ids, list):
			return Response(
				{
					"user_ids": "Ожидается список ID пользователей",
				},
				status=status.HTTP_400_BAD_REQUEST,
			)

		users = User.objects.filter(id__in=user_ids)

		created_assignments = []

		for user in users:
			assignment, created = PolygonUser.objects.get_or_create(
				polygon=polygon,
				user=user,
				defaults={
					"assigned_by": request.user,
					"assigned_by_username": request.user.username,
				},
			)

			if created:
				created_assignments.append(
					{
						"user_id": user.id,
						"username": user.username,
					}
				)
		return Response(
			{
				"polygon_id": polygon.id,
				"polygon_name": polygon.name,
				"created_assignments": created_assignments,
			},
			status=status.HTTP_201_CREATED,
		)


class RejectedPolygonViewSet(ModelViewSet):
	queryset = RejectedPolygon.objects.all().order_by('-created_at')
	serializer_class = RejectedPolygonSerializer
	authentication_classes = (JWTAuthentication,)
	permission_classes = (RejectedPolygonPermission,)
