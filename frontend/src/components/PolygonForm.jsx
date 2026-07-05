import { useState } from "react";
import { createPolygon } from "../api/polygonsApi";

function buildWktPolygon(points) {
	const wktPoints = points.map((point) => point.lon + " " + point.lat);

	const firstPoint = points[0];
	const lastPoint = points[points.length - 1];

	const isClosed = 
		firstPoint.lat === lastPoint.lat &&
		firstPoint.lon === lastPoint.lon;

	if (!isClosed) {
		wktPoints.push(firstPoint.lon + " " + firstPoint.lat);
	}

	return "POLYGON((" + wktPoints.join(", ") + "))";
}

export default function PolygonForm({ onSuccess, onNotify }) {
	const [name, setName] = useState("");
	const [lat, setLat] = useState("");
	const [lon, setLon] = useState("");
	const [points, setPoints] = useState([]);
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	function addPoint() {
		setError("");

		const parsedLat = Number(lat);
		const parsedLon = Number(lon);

		if (lat === "" || lon === "") {
			setError("Введите широту и долготу");
			return;
		}

		if (Number.isNaN(parsedLat) || Number.isNaN(parsedLon)) {
			setError("Широта и долгота должны быть числами");
			return;
		}

		if (parsedLat < -90 || parsedLat > 90) {
			setError("Широта должна быть в диапазоне от -90 до 90");
			return;
		}

		setPoints((prevPoints) => [
			...prevPoints,
			{
				lat: parsedLat,
				lon: parsedLon,
			},
		]);

		setLat("");
		setLon("");
	}

	function clearPoints() {
		setPoints([]);
		setError("");
	}

	async function handleSubmit(event) {
		event.preventDefault();
		setError("");

		if (!name.trim()) {
			setError("Введите название полигона");
			return;
		}

		if (points.length < 3) {
			setError("Для полигона нужно минимум 3 точки");
			return;
		}

		const polygon = buildWktPolygon(points);

		setIsLoading(true);

		try {
			await createPolygon({
				name,
				polygon,
			});
			setName("");
			setLat("");
			setLon("");
			setPoints([]);
			onNotify("Полигон успешно добавлен", "success");
		} catch (error) {
			const errorText = JSON.stringify(error, null, 2);
			
			setError(JSON.stringify(error, null, 2));
			onNotify("Не удалось добавить полигон. Проверьте ошибку в форме", "error");
		} finally {
			await onSuccess();
			setIsLoading(false);
		}
	}

	return (
		<form onSubmit={handleSubmit}>
			<h2>Добавить полигон</h2>

			<div>
				<label>Название полигона</label>
				<br/>
				<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Название полигона"/>
			</div>
			
			<div>
				<label>Широта</label>
				<br/>
				<input value={lat} onChange={(event) => setLat(event.target.value)} placeholder="Широта" />
			</div>
			
			<div>
				<label>Долгота</label>
				<br/>
				<input value={lon} onChange={(event) => setLon(event.target.value)} placeholder="Долгота" />
			</div>

			<button type="button" onClick={addPoint}>Добавить точку</button>

			<button type="button" onClick={clearPoints}>Очистить точки</button>

			<div>
				<label>Добавленные точки</label>
				<br/>
				<textarea 
					value={points
						.map((point, index) => (index + 1) + ". lat: " + point.lat + ", lon: " + point.lon)
						.join("\n")}
					readOnly
					rows={6}
					cols={70}
				/>
			</div>

			<div>
				<label>WKT, который будет отправлен на backend</label>
				<br/>
				<textarea
					value={points.length >= 3 ? buildWktPolygon(points) : ""}
					readOnly
					rows={4}
					cols={70}
				/>
			</div>
			<button type="submit" disabled={isLoading}>{isLoading ? "Отправка..." : "Submit"}</button>

			{error && (
				<pre style={{ color: "red" }}>
					{error}
				</pre>
			)}
		</form>		
	);
}