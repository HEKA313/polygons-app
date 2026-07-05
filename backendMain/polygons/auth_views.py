from rest_framework import generics, permissions

from .auth_serializers import RegistrationSerializer

class RegistrationView(generics.CreateAPIView):
	serializer_class = RegistrationSerializer
	permission_classes = (permissions.AllowAny,)