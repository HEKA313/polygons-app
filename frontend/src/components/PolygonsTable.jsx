import { Fragment, useState } from "react";
import {
	assignUsersToPolygon,
	deletePolygon,
	updatePolygon,
} from "../api/polygonsApi";

export default function PolygonsTable({
	polygons,
	onSuccess,
	onSelect,
	onNotify,
	isAdmin,
	users,
}) {
	const [editingId, setEditId] = useState(null);
	const [editName, setEditName] = useState("");
	const [editPolygon, setEditPolygon] = useState("");
	const [assigningPolygonId, setAssigningPolygonId] = useState(null);
	const [selectedUserIds, setSelectedUserIds] = useState([]);

	function toggleUserId(userId) {
		setSelectedUserIds((prevUserIds) => {
			if (prevUserIds.includes(userId)) {
				return prevUserIds.filter((id) => id !== userId);
			}

			return [
				...prevUserIds,
				userId,
			];
		});
	}

	async function handleAssignUsers(polygonId) {
		try {
			await assignUsersToPolygon(polygonId, selectedUserIds);

			setAssigningPolygonId(null);
			setSelectedUserIds([]);

			await onSuccess();

			onNotify("Пользователи назначены на полигон", "success");
		} catch (error) {
			console.error("Ошибка назначения пользователей: ", error);
			onNotify("Не удалось назначить пользователей", error);
		}
	}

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
						<th>Назначенные пользователи</th>
						<th>Действия</th>
					</tr>
				</thead>

				<tbody>
					{polygons.map((polygon) => (
						<Fragment key={polygon.id}>
							<tr 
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
								{isAdmin && (
									<td>
										{polygon.assigned_users && polygon.assigned_users.length > 0 ? (
											polygon.assigned_users.map((user) => (
												<div key={user.id}>
													{user.username}
												</div>
											))
										) : (
											<span>Нет назначений</span>
										)}
									</td>
								)}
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
												<button
													type="button"
													onClick={(event) => {
														event.stopPropagation();
														setAssigningPolygonId(polygon.id);
														setSelectedUserIds([]);
													}}
												>
												Назначить пользователей
												</button>
											</>
										) : (
											<span>Только просмотр</span>
										)
									)}
								</td>
							</tr>

							{assigningPolygonId === polygon.id && (
								<tr>
									<td colSpan="6">
										<div className="assing-users-block">
											<h3>Назначить пользователей на полигон: {polygon.name}</h3>

											{users.length === 0 ? (
												<p>Пользователи не найдены</p>
											) : (
												users.map((user) => (
													<label key={user.id} className="user-checkbox">
														<input
															type="checkbox"
															checked={selectedUserIds.includes(user.id)}
															onChange={() => toggleUserId(user.id)}
														/>

														{user.username} ({user.role})
													</label>
												))
											)}

											<div>
												<button
													type="button"
													onClick={() => handleAssignUsers(polygon.id)}
												>
												Назначить
												</button>

												<button
													type="button"
													onClick={() => {
														setAssigningPolygonId(null);
														setSelectedUserIds([]);
													}}
												>
												Отмена
												</button>
											</div>
										</div>
									</td>
								</tr>
							)}
						</Fragment>
					))}
				</tbody>
			</table>
		</div>
	);
}