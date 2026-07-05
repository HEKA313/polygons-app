import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

function parseWktPolygon(wkt) {
	if (!wkt) {
		return null;
	}

	const cleanWkt = String(wkt).replace("SRID=4326;", "").trim();

	const match = cleanWkt.match(/POLYGON\s*\(\s*\((.+)\)\s*\)/i);

	if (!match) {
		return null;
	}

	const coordinates = match[1].split(",")
	.map((pair) => {
		const parts = pair.trim().split(/\s+/);

		return [
			Number(parts[0]),
			Number(parts[1]),
		];
	});

	return {
		type: "Feature",
		properties: {},
		geometry: {
			type: "Polygon",
			coordinates: [coordinates],
		},
	};
}

function getBoundsFromCoordinates(coordinates) {
	const bounds = new maplibregl.LngLatBounds();

	coordinates.forEach((coordinate) => {
		bounds.extend(coordinate);
	});

	return bounds;
}

export default function MapView({ selectedPolygon, onClearSelectedPolygon }) {
	const mapContainer = useRef(null);
	const mapRef = useRef(null);

	useEffect(() => {
		if (mapRef.current) {
			return;
		}

		const map = new maplibregl.Map({
			container: mapContainer.current,
			style: "https://demotiles.maplibre.org/style.json",
			center: [30,60],
			zoom: 1.5,
		});

		map.addControl(new maplibregl.NavigationControl(), "top-right");

		map.on("style.load", () => {
			map.setProjection({
				type: "globe",
			});

			map.addSource("selected-polygon", {
				type: "geojson",
				data: {
					type: "FeatureCollection",
					features: [],
				},
			});

			map.addLayer({
				id: "selected-polygon-fill",
				type: "fill",
				source: "selected-polygon",
				paint: {
					"fill-opacity": 0.4,
				},
			});

			map.addLayer({
				id: "selected-polygon-line",
				type: "line",
				source: "selected-polygon",
				paint: {
					"line-width": 3,
				},
			});
		});

		mapRef.current = map;

		return () => {
			map.remove();
			mapRef.current = null;
		};
	}, []);

	useEffect(() => {
		const map = mapRef.current;

		if (!map) {
			return;
		}

		if (!selectedPolygon) {
			const source = map.getSource("selected-polygon");

			if (source) {
				source.setData({
					type: "FeatureCollection",
					features: [],
				});
			}

			return;
		}

		const geoJsonPolygon = parseWktPolygon(selectedPolygon.polygon);

		if (!geoJsonPolygon) {
			console.error("Не удалось разобрать WKT: ", selectedPolygon.polygon);
			return;
		}

		function updatePolygonOnMap() {
			const source = map.getSource("selected-polygon");

			if (!source) {
				return;
			}

			source.setData({
				type: "FeatureCollection",
				features: [geoJsonPolygon],
			});

			const coordinates = geoJsonPolygon.geometry.coordinates[0];
			const bounds = getBoundsFromCoordinates(coordinates);

			map.fitBounds(bounds, {
				padding: 80,
				maxZoom: 8,
			});
		}

		if (map.isStyleLoaded()) {
			updatePolygonOnMap();
		} else {
			map.once("style.load", updatePolygonOnMap);
		}
	}, [selectedPolygon]);

	return (
		<div>
			<h2>Карта</h2>

			{selectedPolygon && (
				<div>
					<p>
						Выбран полигон: {selectedPolygon.name}
					</p>
					<button type="button" onClick={onClearSelectedPolygon}>
						Снять выделение
					</button>
				</div>
			)}

			<div ref={mapContainer} className="map-container" />
		</div>
	);
}