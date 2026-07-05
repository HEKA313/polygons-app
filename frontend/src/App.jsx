import { useEffect, useState } from "react";
import { getPolygons, getRejectedPolygons } from "./api/polygonsApi";
import PolygonForm from "./components/PolygonForm";
import PolygonsTable from "./components/PolygonsTable";
import RejectedPolygonsTable from "./components/RejectedPolygonsTable";
import MapView from "./components/MapView";
import PolygonSearch from "./components/PolygonSearch";
import Notification from "./components/Notification";

export default function App() {
  const [polygons, setPolygons] = useState([])
  const [rejectedPolygons, setRejectedPolygons] = useState([])
  const [error, setError] = useState("")
  const [selectedPolygon, setSelectedPolygon] = useState(null);
  const [notification, setNotification] = useState(null);

  async function loadData() {
    const polygonsData = await getPolygons();
    const rejectedPolygonsData = await getRejectedPolygons();

    setPolygons(polygonsData);
    setRejectedPolygons(rejectedPolygonsData);
  }

  useEffect(() => {
    loadData();
  }, []);

  function showNotification(message, type) {
    setNotification({
      message: message,
      type: type
    });
  }

  return (
    <div className="container">
      <h1>PolygonsApp</h1>

      <Notification
        notification={notification}
        onClose={() => setNotification(null)}
      />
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

      <PolygonForm onSuccess={loadData} onNotify={showNotification}/>

      <hr/>

      <PolygonsTable 
        polygons={polygons}
        onSuccess={loadData}
        onSelect={setSelectedPolygon}
        onNotify={showNotification}
      />

      <hr/>

      <RejectedPolygonsTable 
        rejectedPolygons={rejectedPolygons}
        onSuccess={loadData}
        onNotify={showNotification}
      />
    </div>
  );
}
