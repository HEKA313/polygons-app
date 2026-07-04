import { useEffect, useState } from "react";
import { getPolygons, getRejectedPolygons } from "./api/polygonsApi";
import PolygonForm from "./components/PolygonForm";
import PolygonsTable from "./components/PolygonsTable";
import RejectedPolygonsTable from "./components/RejectedPolygonsTable";

export default function App() {
  const [polygons, setPolygons] = useState([])
  const [rejectedPolygons, setRejectedPolygons] = useState([])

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
    <div>
      <h1>PolygonsApp</h1>

      <PolygonForm onSuccess={loadData} />

      <hr/>

      <PolygonsTable polygons={polygons} onSuccess={loadData} />

      <hr/>

      <RejectedPolygonsTable rejectedPolygons={rejectedPolygons} onSuccess={loadData} />
    </div>
  );
}
