import os
import requests
from rest_framework.exceptions import ValidationError


def check_polygon_intersections(name, polygon):
	checker_url = os.getenv("CHECKER_URL")

	if not checker_url:
		raise ValidationError(
			{
				"checker": "Не задан CHECKER_URL для Backend 2",
			}
		)

	response = requests.post(
		checker_url,
		json={
			"name": name,
			"polygon": polygon.wkt,
		},
		timeout=5,
	)

	if response.status_code >= 400:
		raise ValidationError(
			{
				"checker_status": response.status_code,
				"checker_response": response.text,
			}
		)

	return response.json()
