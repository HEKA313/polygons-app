from rest_framework.viewsets import ModelViewSet
from rest_framework_simplejwt.authentication import JWTAuthentication

from .models import Polygon, RejectedPolygon
from .serializer import PolygonsSerializer, RejectedPolygonSerializer
from .permissions import PolygonPermission, RejectedPolygonPermission


class PolygonsViewSet(ModelViewSet):
	queryset = Polygon.objects.all().order_by('-created_at')
	serializer_class = PolygonsSerializer
	authentication_classes = (JWTAuthentication,)
	permission_classes = (PolygonPermission,)


class RejectedPolygonViewSet(ModelViewSet):
	queryset = RejectedPolygon.objects.all().order_by('-created_at')
	serializer_class = RejectedPolygonSerializer
	authentication_classes = (JWTAuthentication,)
	permission_classes = (RejectedPolygonPermission,)
