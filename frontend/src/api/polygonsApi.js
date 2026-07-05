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

async function refreshAccessToken() {
	const refreshToken = localStorage.getItem("refreshToken");

	if (!refreshToken) {
		throw {
			detail: "Refresh token not found",
		};
	}

	const response = await fetch(`${API_URL}/auth/refresh/`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			refresh: refreshToken,
		}),
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		logoutUser();
		throw result;
	}

	localStorage.setItem("accessToken", result.access);

	return result.access;
}

async function authorizedFetch(url, options = {}) {
	const response = await fetch(url, {
		...options,
		headers: {
			...(options.headers || {}),
			...getAuthHeaders(),
		},
	});

	if (response.status !== 401) {
		return response;
	}

	await refreshAccessToken();

	return fetch(url, {
		...options,
		headers: {
			...(options.headers || {}),
			...getAuthHeaders(),
		},
	});
}

export async function getPolygons() {
	const response = await authorizedFetch(`${API_URL}/polygons/`, {
		method: "GET",
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function getRejectedPolygons() {
	const response = await authorizedFetch(`${API_URL}/rejected-polygons/`, {
		method: "GET",
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function createPolygon(data) {
	console.log("AUTH HEADERS:", getAuthHeaders());

	const response = await authorizedFetch(`${API_URL}/polygons/`, {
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
	console.log(getAuthHeaders());

	const response = await authorizedFetch(`${API_URL}/polygons/${id}/`, {
		method: "DELETE",
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function deleteRejectedPolygon(id) {
	const response = await authorizedFetch(`${API_URL}/rejected-polygons/${id}/`, {
		method: "DELETE",
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function updatePolygon(id, data) {
	const response = await authorizedFetch(`${API_URL}/polygons/${id}/`, {
		method: "PATCH",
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
	const response = await authorizedFetch(`${API_URL}/auth/me/`, {
		method: "GET",
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function getUsers() {
	const response = await authorizedFetch(`${API_URL}/auth/users/`, {
		method: "GET",
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}

export async function assignUsersToPolygon(polygonId, userIds) {
	const response = await authorizedFetch(`${API_URL}/polygons/${polygonId}/assign-users/`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			user_ids: userIds,
		}),
	});

	const result = await parseResponse(response);

	if (!response.ok) {
		throw result;
	}

	return result;
}