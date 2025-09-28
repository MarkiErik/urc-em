import { useEffect, useState, useRef } from "react";
import { fetchPoints, type Point, type ArrowData, useMapLayers } from "~/lib/leaflet-helpers";
import { EdgeArrows } from "~/components/EdgeArrow";
import { MapFilters } from "~/components/Filters";

declare const L: typeof import("leaflet");

export function Homepage() {
  const [map, setMap] = useState<L.Map | null>(null);
  const [points, setPoints] = useState<Point[]>([]);
  const [showPoints, setShowPoints] = useState<boolean>(true);
  const arrowsRef = useRef<{ updateArrows: (data: ArrowData[]) => void }>(null);

  useMapLayers(map, points, arrowsRef, { showPoints });

  // Init
  useEffect(() => {
    const leafletMap = L.map("map", { zoomControl: true }).setView([49.8, 15.5], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
    }).addTo(leafletMap);

    setMap(leafletMap);
    
    fetchPoints().then(setPoints);

    return () => { leafletMap.remove(); };
  }, []);
  
  return (
    <main className="w-full min-h-screen relative">
      <div id="map" className="absolute inset-0 w-full h-full" />
      <EdgeArrows ref={arrowsRef} />
      <MapFilters showPoints={showPoints} onChange={setShowPoints} />
    </main>
  );
}

