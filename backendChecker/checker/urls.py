from django.urls import path

from .views import checker_intersections

urlpatterns = [
	path('check-intersections/', checker_intersections),
]
