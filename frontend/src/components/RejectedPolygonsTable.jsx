export default function RejectedPolygonsTable({ rejectedPolygons }) {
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
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}