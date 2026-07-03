from django.contrib.gis.geos import Polygon


def normalize_longitude(lon):
	if lon > 180:
		return lon - 360

	if lon < -180:
		return lon + 360
	return lon


def polygon_crosses_antimeridian(coords):
	for lon, lat in coords:
		if lon > 180 or lon < -180:
			return True

	return False


def normalize_polygon(geom):
	outer_ring = geom.coords[0]

	crosses_antimeridian = polygon_crosses_antimeridian(outer_ring)

	normed_coords = []

	for lon, lat in outer_ring:
		normalized_lon = normalize_longitude(lon)
		normed_coords.append([normalized_lon, lat])

	normed_polygon = Polygon(normed_coords, srid=4326)

	return normed_polygon, crosses_antimeridian
