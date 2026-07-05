import { useEffect, useState } from "react";

import {
  getPolygons,
  getRejectedPolygons,
  logoutUser,
} from "./api/polygonsApi";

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

  useEffect(() => {
    if (isAuthenticated) {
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

  return (
    <div className="container">
      <h1>PolygonsApp</h1>

      <Notification
        notification={notification}
        onClose={() => setNotification(null)}
      />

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
      />

      <hr />

      <RejectedPolygonsTable
        rejectedPolygons={rejectedPolygons}
        onSuccess={loadData}
        onNotify={showNotification}
      />
    </div>
  );
}