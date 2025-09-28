import { useEffect } from 'react';

declare const L: typeof import("leaflet");

export interface Point {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

const pointsData: Point[] = [
  { id: "praha", name: "Praha", lat: 50.087, lng:14.421 },
  { id: "brno", name: "Brno", lat:49.1951, lng:16.6068 },
  { id: "ostrava", name: "Ostrava", lat: 49.8209, lng: 18.2625 },
];

export function fetchPoints(): Promise<Point[]> {
  return new Promise(resolve => {
    setTimeout(() => resolve(pointsData), 500);
  });
}


export interface ArrowData {
  id: string;
  x: number;
  y: number;
  angleDeg: number;
  distKm: number;
  visible: boolean;
}

function rayIntersectRect(
  p0: L.Point,
  p1: L.Point,
  rect: { left: number; right: number; top: number; bottom: number }
): L.Point | null {
  const x0 = p0.x, y0 = p0.y;
  const dx = p1.x - p0.x, dy = p1.y - p0.y;
  const ts: number[] = [];
  if (dx !== 0) { ts.push((rect.left - x0) / dx); ts.push((rect.right - x0) / dx); }
  if (dy !== 0) { ts.push((rect.top - y0) / dy); ts.push((rect.bottom - y0) / dy); }

  let best: { t: number; x: number; y: number } | null = null;
  for (const t of ts) {
    if (t <= 0 || t > 1) continue;
    const x = x0 + t * dx; const y = y0 + t * dy;
    const eps = 1e-6;
    const onVerticalEdge = Math.abs(x - rect.left) < eps || Math.abs(x - rect.right) < eps;
    const onHorizontalEdge = Math.abs(y - rect.top) < eps || Math.abs(y - rect.bottom) < eps;
    const insideVerticalBounds = y >= rect.top - eps && y <= rect.bottom + eps;
    const insideHorizontalBounds = x >= rect.left - eps && x <= rect.right + eps;

    if ((onVerticalEdge && insideVerticalBounds) || (onHorizontalEdge && insideHorizontalBounds)) {
      if (!best || t < best.t) {
        best = { t, x, y };
      }
    }
  }
  return best ? new L.Point(best.x, best.y) : null;
}

function computeArrows(
  map: L.Map,
  points: Point[],
  edgePadding: number
): ArrowData[] {
  const mapBounds = map.getBounds();
  const mapCenter = map.getCenter();
  const mapCenterPoint = map.latLngToContainerPoint(mapCenter);
  const mapSize = map.getSize();
  const screenRect = {
    left: edgePadding,
    right: mapSize.x - edgePadding,
    top: edgePadding,
    bottom: mapSize.y - edgePadding,
  };

  return points.map((point): ArrowData => {
    const pointLatLng = L.latLng(point.lat, point.lng);

    if (mapBounds.contains(pointLatLng)) {
      return { id: point.id, x: 0, y: 0, angleDeg: 0, distKm: 0, visible: false };
    }

    const pointOnScreen = map.latLngToContainerPoint(pointLatLng);
    const angleRad = Math.atan2(pointOnScreen.y - mapCenterPoint.y, pointOnScreen.x - mapCenterPoint.x);
    const angleDeg = (angleRad * 180) / Math.PI;

    const hitPoint = rayIntersectRect(mapCenterPoint, pointOnScreen, screenRect);

    if (hitPoint) {
      return {
        id: point.id,
        x: hitPoint.x,
        y: hitPoint.y,
        angleDeg,
        distKm: mapCenter.distanceTo(pointLatLng) / 1000,
        visible: true,
      };
    }

    return { id: point.id, x: 0, y: 0, angleDeg: 0, distKm: 0, visible: false };
  });
}

// --- React Hook --- //

export interface MapLayerOptions {
  showPoints: boolean;
}

export function useMapLayers(
  map: L.Map | null,
  points: Point[],
  arrowsRef: React.RefObject<{ updateArrows: (data: ArrowData[]) => void } | null>,
  options: MapLayerOptions
) {
  const EDGE_PADDING = 16;

  useEffect(() => {
    if (!map || !arrowsRef.current) return;

    const markerLayer = L.layerGroup();
    const events = 'move zoom moveend zoomend resize';

    // --- Logika pre Značky ---
    if (options.showPoints && points.length > 0) {
      markerLayer.addTo(map);
      points.forEach((point) => {
        L.marker([point.lat, point.lng], { title: point.name })
          .bindPopup(`<b>${point.name}</b>`)
          .addTo(markerLayer);
      });
    }

    // --- Logika pre Šípky ---
    const handleMapChange = () => {
      if (!options.showPoints || points.length === 0) {
        arrowsRef.current?.updateArrows([]);
        return;
      }

      const newArrows = computeArrows(map, points, EDGE_PADDING);
      arrowsRef.current?.updateArrows(newArrows);
    };

    // Prvé spustenie a prihlásenie listenerov len ak showPoints
    handleMapChange();
    if (options.showPoints) {
      map.on(events, handleMapChange);
    }

    // --- Cleanup ---
    return () => {
      if (options.showPoints) map.off(events, handleMapChange);
      if (map.hasLayer(markerLayer)) map.removeLayer(markerLayer);
      arrowsRef.current?.updateArrows([]);
    };
  }, [map, points, arrowsRef, options.showPoints]);
}

