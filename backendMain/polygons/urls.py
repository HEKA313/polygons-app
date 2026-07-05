from django.urls import path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .views import PolygonsViewSet, RejectedPolygonViewSet
from .auth_views import CurrentUserView, RegistrationView, UsersListView

router = DefaultRouter()
router.register('polygons', PolygonsViewSet, basename='polygons')
router.register('rejected-polygons', RejectedPolygonViewSet, basename='rejected-polygons')

urlpatterns = [
	path("auth/register/", RegistrationView.as_view(), name="register"),
	path("auth/login/", TokenObtainPairView.as_view(), name="login"),
	path("auth/refresh/", TokenRefreshView.as_view(), name="refresh"),
	path("auth/me/", CurrentUserView.as_view(), name="current_user"),
	path("auth/users/", UsersListView.as_view(), name="users-list"),
]

urlpatterns += router.urls
