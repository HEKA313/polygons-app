export default function PolygonsTable({ polygons }) {
	return (
		<div>
			<h2>Сохранённые полигоны</h2>

			<table border="1" cellPadding="8">
				<thead>
					<tr>
						<th>ID</th>
						<th>Name</th>
						<th>Polygon</th>
						<th>Antimeridian</th>
					</tr>
				</thead>

				<tbody>
					{polygons.map((polygon) => (
						<tr key={polygon.id}>
							<td>{polygon.id}</td>
							<td>{polygon.name}</td>
							<td>{polygon.polygon}</td>
							<td>{String(polygon.crosses_antimeridian)}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}