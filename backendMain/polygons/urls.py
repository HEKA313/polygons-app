from rest_framework.routers import DefaultRouter

from .views import PolygonsViewSet, RejectedPolygonViewSet

router = DefaultRouter()
router.register('polygons', PolygonsViewSet, basename='polygons')
router.register('rejected-polygons', RejectedPolygonViewSet, basename='rejected-polygons')

urlpatterns = router.urls


