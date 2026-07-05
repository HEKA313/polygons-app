import { deleteRejectedPolygon } from "../api/polygonsApi";

export default function RejectedPolygonsTable({ rejectedPolygons, onSuccess, onNotify, isAdmin }) {
	async function handleDelete(id) {
		const isConfirmed = window.confirm("Удалить отклонённый полигон?");

		if (!isConfirmed) {
			return;
		}

		try {
			await deleteRejectedPolygon(id);
			await onSuccess();
			onNotify("Отклонённый полигон успешно удалён", "success");
		} catch (error) {
			console.error("Ошибка удаления отклонённого полигона: ", error);
			alert("Не удалось удалить отклонённый полигон");
			onNotify("Отклонённый полигон не удалён", "error");
		}
	}

	return (
		<div>
			<h2>Отклонённые полигоны</h2>

			<table border="1" cellPadding="8">
				<thead>
					<tr>
						<th>ID</th>
						<th>Название</th>
						<th>Причина</th>
						<th>Пересечения</th>
						<th>Действия</th>
					</tr>
				</thead>

				<tbody>
					{rejectedPolygons.map((polygon) => (
						<tr key={polygon.id}>
							<td>{polygon.id}</td>
							<td>{polygon.name}</td>
							<td>{polygon.reason}</td>
							<td>
								<pre>{JSON.stringify(polygon.intersections, null, 2)}</pre>
							</td>
							<td>
								{isAdmin ? (
									<button type="button" onClick={() => handleDelete(polygon.id)}>
										Удалить
									</button>
								) : (
									<span>Только просмотр</span>
								)}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}