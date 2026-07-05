import { useState } from "react";
import { deletePolygon, updatePolygon } from "../api/polygonsApi";

export default function PolygonsTable({ polygons, onSuccess, onSelect, onNotyfy, isAdmin }) {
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
			onNotify("Полигон успешно обновлён", "success");
		} catch (error) {
			console.error("Ошибка редактирования полигона: ", error);
			alert("Не удалось обновить полигон");
			onNotify("Полгон не удалось обновить", "error");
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
			onNotify("Полигон удалён", "success");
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
						<tr 
							key={polygon.id}
							onClick={() => onSelect(polygon)}
							style={{ cursor: "pointer" }}
						>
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
										<button 
											type="button"
											onClick={(event) => {
												event.stopPropagation();
												handleSave(polygon.id);
											}}
										>
											Сохранить
										</button>
										<button
											type="button"
											onClick={(event) => {
												event.stopPropagation();
												cancelEdit();
											}}
										>
											Отмена
										</button>
									</>
								) : (
									isAdmin ? (
										<>
											<button 
												type="button"
												onClick={(event) => {
													event.stopPropagation();
													startEdit(polygon);
												}}
											>
												Редактировать
											</button>
											<button 
												type="button"
												onClick={(event) => {
													event.stopPropagation();
													handleDelete(polygon.id);
												}}
											>
												Удалить
											</button>
										</>
									) : (
										<span>Только просмотр</span>
									)
								)}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}