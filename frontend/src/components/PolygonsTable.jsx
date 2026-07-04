import { useState } from "react";
import { deletePolygon, updatePolygon } from "../api/polygonsApi";

export default function PolygonsTable({ polygons, onSuccess }) {
	const [editingId, setEditId] = useState(null);
	const [editName, setEditName] = useState("");
	const [editPolygon, setEditPolygon] = useState("");

	function startEdit(polygon) {
		setEditId(polygon.id);
		setEditName(polygon.name);
		setEditPolygon(polygon.polygon);
	}

	function cancelEdit() {
		setEditId(null);
		setEditName("");
		setEditPolygon("");
	}

	async function handleSave(id) {
		try {
			await updatePolygon(id, {
				name: editName,
				polygon: editPolygon,
			});

			cancelEdit();
			await onSuccess();
		} catch (error) {
			console.error("Ошибка редактирования полигона: ", error);
			alert("Не удалось обновить полигон");
		}
	}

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
							<td>
								{editingId === polygon.id ? (
									<input
										value={editName}
										onChange={(event) => setEditName(event.target.value)}
									/>
								) : (
									polygon.name
								)}
							</td>
							<td>
								{editingId === polygon.id ? (
									<input
										value={editPolygon}
										onChange={(event) => setEditPolygon(event.target.value)}
										rows={4}
										cols={50}
									/>
								) : (
									polygon.polygon
								)}
							</td>
							<td>{String(polygon.crosses_antimeridian)}</td>
							<td>
								{editingId === polygon.id ? (
									<>
										<button type="button" onClick={() => handleSave(polygon.id)}>
											Сохранить
										</button>
										<button type="button" onClick={cancelEdit}>
											Отмена
										</button>
									</>
								) : (
									<>
										<button type="button" onClick={() => startEdit(polygon)}>
											Редактировать
										</button>
										<button type="button" onClick={() => handleDelete(polygon.id)}>
											Удалить
										</button>
									</>
								)}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}