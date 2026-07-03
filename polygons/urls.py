from rest_framework.routers import DefaultRouter

from .views import PolygonsViewSet

router = DefaultRouter()
router.register('polygons', PolygonsViewSet, basename='polygons')

urlpatterns = router.urls


