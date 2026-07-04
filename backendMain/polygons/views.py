from rest_framework.viewsets import ModelViewSet

from .models import Polygon
from .serializer import PolygonsSerializer


class PolygonsViewSet(ModelViewSet):
	queryset = Polygon.objects.all().order_by('-created_at')
	serializer_class = PolygonsSerializer
