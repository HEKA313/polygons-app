const API_URL = "http://localhost:8000/api";

function getAccessToken() {
	return localStorage.getItem("accessToken");
}

function getAuthHeaders() {
	const token = getAccessToken();

	if (!token) {
		return {};
	}

	return {
		Authorization: "Bearer " + token,
	};
}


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
	console.log("TOKEN FROM API FILE:", localStorage.getItem("accessToken"));
	console.log("HEADERS FROM API FILE:", getAuthHeaders());

	const response = await fetch(`${API_URL}/polygons/`, {
		method: "GET",
		headers: {
			...getAuthHeaders(),
		},
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function getRejectedPolygons() {
	const response = await fetch(`${API_URL}/rejected-polygons/`, {
		method: "GET",
		headers: {
			...getAuthHeaders(),
		},
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function createPolygon(data) {
	console.log("AUTH HEADERS:", getAuthHeaders());

	const response = await fetch(`${API_URL}/polygons/`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			...getAuthHeaders(),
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
	console.log(getAuthHeaders());

	const response = await fetch(`${API_URL}/polygons/${id}/`, {
		method: "DELETE",
		headers: {
			...getAuthHeaders(),
		},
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
		headers: {
			...getAuthHeaders(),
		},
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
		headers: {
			"Content-Type": "application/json",
			...getAuthHeaders(),
		},
		body: JSON.stringify(data),
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}



export async function registerUser(data) {
	const response = await fetch(`${API_URL}/auth/register/`, {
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

export async function loginUser(data) {
	const response = await fetch(`${API_URL}/auth/login/`, {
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

	localStorage.setItem("accessToken", result.access);
	localStorage.setItem("refreshToken", result.refresh);

	return result;
}

export function logoutUser() {
	localStorage.removeItem("accessToken");
	localStorage.removeItem("refreshToken");
}

export async function getCurrentUser() {
	const response = await fetch(`${API_URL}/auth/me/`, {
		method: "GET",
		headers: {
			...getAuthHeaders(),
		},
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}