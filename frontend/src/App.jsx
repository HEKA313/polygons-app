import { useEffect, useState } from "react";

import {
  getCurrentUser,
  getPolygons,
  getRejectedPolygons,
  getUsers,
  logoutUser,
} from "./api/polygonsApi"

import AuthForm from "./components/AuthForm";
import MapView from "./components/MapView";
import Notification from "./components/Notification";
import PolygonForm from "./components/PolygonForm";
import PolygonSearch from "./components/PolygonSearch";
import PolygonsTable from "./components/PolygonsTable";
import RejectedPolygonsTable from "./components/RejectedPolygonsTable";

export default function App() {
  const [polygons, setPolygons] = useState([]);
  const [rejectedPolygons, setRejectedPolygons] = useState([]);
  const [error, setError] = useState("");
  const [selectedPolygon, setSelectedPolygon] = useState(null);
  const [notification, setNotification] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("accessToken"))
  );
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);

  async function loadUsers() {
    try {
      const usersData = await getUsers();
      setUsers(usersData);
    } catch (error) {
      console.error("Ошибка загрузки пользователей: ", error);
    }
  }

  function showNotification(message, type) {
    setNotification({
      message: message,
      type: type,
    });
  }

  function handleLogout() {
    logoutUser();
    setIsAuthenticated(false);
    setSelectedPolygon(null);
    setPolygons([]);
    setRejectedPolygons([]);
    setCurrentUser(null);
    setUsers([]);
    showNotification("Вы вышли из аккаунта", "info");
  }

  async function loadData() {
    try {
      setError("");

      const polygonsData = await getPolygons();
      const rejectedPolygonsData = await getRejectedPolygons();

      setPolygons(polygonsData);
      setRejectedPolygons(rejectedPolygonsData);
    } catch (error) {
      console.error("Ошибка загрузки данных:", error);
      setError(JSON.stringify(error, null, 2));

      if (error.detail === "Authentication credentials were not provided.") {
        logoutUser();
        setIsAuthenticated(false);
        showNotification("Сессия недействительна. Войдите заново.", "error");
      }
    }
  }

  async function loadCurrentUser() {
    const user = await getCurrentUser();
    setCurrentUser(user);
    return user;
  }

  useEffect(() => {
    if (currentUser?.role === "admin") {
      loadUsers();
    }
  }, [currentUser]);

  useEffect(() => {
    if (isAuthenticated) {
      loadCurrentUser();
      loadData();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="container">
        <h1>PolygonsApp</h1>

        <Notification
          notification={notification}
          onClose={() => setNotification(null)}
        />

        <AuthForm
          onAuthSuccess={() => setIsAuthenticated(true)}
          onNotify={showNotification}
        />
      </div>
    );
  }

  const isAdmin = currentUser?.role === "admin";

  return (
    <div className="container">
      <h1>PolygonsApp</h1>

      <Notification
        notification={notification}
        onClose={() => setNotification(null)}
      />

      {currentUser && (
        <p>
          Вы вошли как: {currentUser.username} | роль: {currentUser.role}
        </p>
      )}

      <button type="button" onClick={handleLogout}>
        Выйти
      </button>

      <MapView
        selectedPolygon={selectedPolygon}
        onClearSelectedPolygon={() => setSelectedPolygon(null)}
      />

      <PolygonSearch
        polygons={polygons}
        onSelect={setSelectedPolygon}
      />

      {error && (
        <pre style={{ color: "red" }}>
          {error}
        </pre>
      )}

      <PolygonForm
        onSuccess={loadData}
        onNotify={showNotification}
      />

      <hr />

      <PolygonsTable
        polygons={polygons}
        onSuccess={loadData}
        onSelect={setSelectedPolygon}
        onNotify={showNotification}
        isAdmin={isAdmin}
        users={users}
      />

      <hr />

      <RejectedPolygonsTable
        rejectedPolygons={rejectedPolygons}
        onSuccess={loadData}
        onNotify={showNotification}
        isAdmin={isAdmin}
      />
    </div>
  );
}