import { useEffect, useState } from "react";
import { getPolygons, getRejectedPolygons } from "./api/polygonsApi";
import PolygonForm from "./components/PolygonForm";
import PolygonsTable from "./components/PolygonsTable";
import RejectedPolygonsTable from "./components/RejectedPolygonsTable";
import MapView from "./components/MapView";
import PolygonSearch from "./components/PolygonSearch";

export default function App() {
  const [polygons, setPolygons] = useState([])
  const [rejectedPolygons, setRejectedPolygons] = useState([])
  const [error, setError] = useState("")
  const [selectedPolygon, setSelectedPolygon] = useState(null);

  async function loadData() {
    const polygonsData = await getPolygons();
    const rejectedPolygonsData = await getRejectedPolygons();

    setPolygons(polygonsData);
    setRejectedPolygons(rejectedPolygonsData);
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container">
      <h1>PolygonsApp</h1>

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

      <PolygonForm onSuccess={loadData} />

      <hr/>

      <PolygonsTable 
        polygons={polygons}
        onSuccess={loadData}
        onSelect={setSelectedPolygon}
      />

      <hr/>

      <RejectedPolygonsTable 
        rejectedPolygons={rejectedPolygons}
        onSuccess={loadData} 
      />
    </div>
  );
}
