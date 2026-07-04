import { deletePolygon } from "../api/polygonsApi";

export default function PolygonsTable({ polygons, onSuccess }) {
	async function handleDelete(id) {
		const isConfirmed = window.confirm("Удалить этот полигон?");

		if (!isConfirmed) {
			return;
		}

		try {
			await deletePolygon(id);
			await onSuccess();
		} catch (error) {
			console.error("Ошибка удаления полигона: ", error);
			alert("Не удалось удалить полигон");
		}
	}

	return (
		<div>
			<h2>Сохранённые полигоны</h2>

			<table border="1" cellPadding="8">
				<thead>
					<tr>
						<th>ID</th>
						<th>Название</th>
						<th>Полигон</th>
						<th>Антимеридиан</th>
						<th>Действия</th>
					</tr>
				</thead>

				<tbody>
					{polygons.map((polygon) => (
						<tr key={polygon.id}>
							<td>{polygon.id}</td>
							<td>{polygon.name}</td>
							<td>{polygon.polygon}</td>
							<td>{String(polygon.crosses_antimeridian)}</td>
							<td>
								<button type="button" onClick={() => handleDelete(polygon.id)}>
									Удалить
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}