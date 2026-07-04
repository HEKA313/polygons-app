from rest_framework.viewsets import ModelViewSet

from .models import Polygon, RejectedPolygon
from .serializer import PolygonsSerializer, RejectedPolygonSerializer


class PolygonsViewSet(ModelViewSet):
	queryset = Polygon.objects.all().order_by('-created_at')
	serializer_class = PolygonsSerializer

class RejectedPolygonViewSet(ModelViewSet):
	queryset = RejectedPolygon.objects.all().order_by('-created_at')
	serializer_class = RejectedPolygonSerializer
