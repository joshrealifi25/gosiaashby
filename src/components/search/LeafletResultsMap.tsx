"use client";

import { useEffect } from "react";
import Link from "next/link";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { MapHome } from "./types";

const PIN = L.divIcon({
  className: "",
  html: `<div class="rf-map-pin"><span></span></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

function FitBounds({ homes }: { homes: MapHome[] }) {
  const map = useMap();
  useEffect(() => {
    if (homes.length === 0) return;
    map.fitBounds(
      L.latLngBounds(homes.map((h) => [h.lat, h.lng] as [number, number])),
      { padding: [40, 40], maxZoom: 15 },
    );
  }, [map, homes]);
  return null;
}

/** Free fallback map (OpenStreetMap / CARTO) used until a Google key is set. */
export function LeafletResultsMap({ homes }: { homes: MapHome[] }) {
  return (
    <MapContainer
      center={[34.02, -118.45]}
      zoom={11}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      <FitBounds homes={homes} />
      {homes.map((h) => (
        <Marker key={h.href} position={[h.lat, h.lng]} icon={PIN}>
          <Popup>
            <Link href={h.href} className="block w-48 text-rf-heading">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={h.image} alt="" className="w-full h-24 object-cover mb-2" />
              <span className="block font-serif text-lg">{h.price}</span>
              <span className="block text-xs text-rf-muted">
                {h.beds} bd · {h.baths} ba · {h.address}
              </span>
            </Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
