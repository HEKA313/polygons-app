from django.contrib.auth import get_user_model
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from .auth_serializers import RegistrationSerializer

User = get_user_model()

class RegistrationView(generics.CreateAPIView):
	serializer_class = RegistrationSerializer
	permission_classes = (permissions.AllowAny,)

class CurrentUserView(APIView):
	permission_classes = (permissions.IsAuthenticated,)

	def get(self,request):
		user = request.user

		return Response({
			"id": user.id,
			"username": user.username,
			"email": user.email,
			"is_staff": user.is_staff,
			"is_superuser": user.is_superuser,
			"role": "admin" if user.is_staff or user.is_superuser else "user",
		})

class UsersListView(APIView):
	permission_classes = (permissions.IsAdminUser,)

	def get(self,request):
		users = User.objects.all().order_by('username')

		return Response(
			{
				"id": user.id,
				"username": user.username,
				"email": user.email,
				"is_staff": user.is_staff,
				"is_superuser": user.is_superuser,
				"role": "admin" if user.is_staff or user.is_superuser else "user",
			}
			for user in users
		)
