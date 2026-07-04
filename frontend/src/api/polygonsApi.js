const API_URL = "http://localhost:8000/api";

async function parseResponse(response) {
	const text = await response.text();

	if (!text) {
		return {};
	}

	try {
		return JSON.parse(text);
	} catch {
		return {
			message: text,
		};
	}
}

export async function getPolygons() {
	const response = await fetch(`${API_URL}/polygons/`);
	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function getRejectedPolygons() {
	const response = await fetch(`${API_URL}/rejected-polygons/`);
	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function createPolygon(data) {
	const response = await fetch(`${API_URL}/polygons/`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(data),
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function deletePolygon(id) {
	const response = await fetch(`${API_URL}/polygons/${id}/`, {
		method: "DELETE",
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function deleteRejectedPolygon(id) {
	const response = await fetch(`${API_URL}/rejected-polygons/${id}/`, {
		method: "DELETE",
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function updatePolygon(id, data) {
	const response = await fetch(`${API_URL}/polygons/${id}/`, {
		method: "PATCH",
		headers: {"Content-Type" : "application/json",},
		body: JSON.stringify(data),
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}