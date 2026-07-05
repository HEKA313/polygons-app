import { useState } from "react";
import { loginUser, registerUser } from "../api/polygonsApi";

export default function AuthForm({ onAuthSuccess, onNotify }) {
	const [mode, setMode] = useState("login");
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [role, setRole] = useState("user");
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	async function handleSubmit(event) {
		event.preventDefault();
		setError("");
		setIsLoading(true);

		try {
			if (mode === "register") {
				await registerUser({
					username: username,
					email: email,
					password: password,
					role: role,
				});

				onNotify("Регистрация прошла успешно", "success");
				setMode("login");
			} else {
				await loginUser({
					username: username,
					password: password,
				});

				onNotify("Вы успешно вошли", "success");
				onAuthSuccess();
			}
		} catch (error) {
			setError(JSON.stringify(error, null, 2));
			onNotify("Ошибка авторизации", "error");
		} finally {
			setIsLoading(false);
		}
	}

	return (
		<div className="auth-block">
			<h2>{mode === "login" ? "Вход" : "Регистрация"}</h2>

			<form onSubmit={handleSubmit}>
				<div>
					<label>Имя пользователя</label>
					<br/>
					<input
						value={username}
						onChange={(event) => setUsername(event.target.value)}
						placeholder="Имя пользователя"
					/>
				</div>

				{mode === "register" && (
					<div>
						<label>Email</label>
						<br/>
						<input
							value={email}
							onChange={(event) => setEmail(event.target.value)}
							placeholder="Email"
						/>
					</div>
				)}

				<div>
					<label>Пароль</label>
					<br/>
					<input
						type="password"
						value={password}
						onChange={(event) => setPassword(event.target.value)}
						placeholder="Пароль"
					/>
				</div>

				{mode === "register" && (
					<div>
						<label>Роль</label>
						<br />
						<select
							value={role}
							onChange={(event) => setRole(event.target.value)}>
							<option value="user">user</option>
							<option value="admin">admin</option>
						</select>
					</div>
				)}

				<button type="submit" disabled={isLoading}>
					{isLoading ? "Загрузка..." : mode === "login" ? "Войти" : "Зарегистрироваться"}
				</button>

				<button
					type="button"
					onClick={() => {
						setError("");
						setMode(mode === "login" ? "register" : "login");
					}}
				>
					{mode === "login" ? "Перейти к регистрации" : "Перейти ко входу"}
				</button>

				{error && (
					<pre style={{ color: "red" }}>
						{error}
					</pre>
				)}
			</form>
		</div>
	);
}