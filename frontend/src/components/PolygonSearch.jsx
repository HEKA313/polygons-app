import { useState } from "react";

export default function PolygonSearch({ polygons, onSelect }) {
	const [searchValue, setSearchValue] = useState("");

	const filteredPolygons = polygons.filter((polygon) => 
		polygon.name.toLowerCase().includes(searchValue.toLowerCase())
	);

	return (
		<div className="search-block">
			<h2>Поиск полигона на карте</h2>

			<input
				value={searchValue}
				onChange={(event) => setSearchValue(event.target.value)}
				placeholder="Введите название полигона"
			/>

			{searchValue && (
				<div className="search-results">
					{filteredPolygons.length === 0 ? (
						<p>Полигоны не найдены</p>
					) : (
						filteredPolygons.map((polygon) => (
							<button
								key={polygon.id}
								type="button"
								onClick={() => onSelect(polygon)}
							>
								{polygon.name}
							</button>
						))
					)}
				</div>
			)}
		</div>
	);
}