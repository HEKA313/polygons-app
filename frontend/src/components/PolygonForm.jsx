import { useState } from "react";
import { createPolygon } from "../api/polygonsApi";

export default function PolygonForm({ onSuccess }) {
	const [name, setName] = useState("");
	const [polygon, setPolygon] = useState("");
	const [error, setError] = useState("");

	async function handleSubmit(event) {
		event.preventDefault();
		setError("");

		try {
			await createPolygon({
				name,
				polygon,
			});

			setName("");
			setPolygon("");

			onSuccess();
		} catch (error) {
			setError(JSON.stringify(error, null, 2));
		}
	}

	return (
		<form onSubmit={handleSubmit}>
			<h2>Добавить полигон</h2>

			<div>
				<label>Название</label>
				<br/>
				<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Название полигона"/>
			</div>
			
			<div>
				<label>Полигон WKT</label>
				<br/>
				<textarea value={polygon} onChange={(event) => setPolygon(event.target.value)} placeholder="POLYGON((30 60, 31 60, 31 61, 30 60))" rows={4} cols={70} />
			</div>
			
			<button type="submit">Submit</button>

			{error && (
				<pre style={{ color: "red" }}>
					{error}
				</pre>
			)}
		</form>		
	);
}