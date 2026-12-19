"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  APIProvider,
  InfoWindow,
  Map,
  Marker,
  useApiIsLoaded,
  useMap,
} from "@vis.gl/react-google-maps";
import type { MapHome } from "./types";

// Muted, warm map style to sit with the cream palette.
const STYLES: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#efe8de" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#6f665c" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#f7f3ed" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#f7f3ed" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#e6dccf" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#cdd8d6" }] },
];

function FitBounds({ homes }: { homes: MapHome[] }) {
  const map = useMap();
  useEffect(() => {
    if (!map || homes.length === 0) return;
    const bounds = new google.maps.LatLngBounds();
    homes.forEach((h) => bounds.extend({ lat: h.lat, lng: h.lng }));
    map.fitBounds(bounds, 48);
    if (homes.length === 1) map.setZoom(15);
  }, [map, homes]);
  return null;
}

function Pins({ homes }: { homes: MapHome[] }) {
  const loaded = useApiIsLoaded();
  const [open, setOpen] = useState<MapHome | null>(null);
  if (!loaded) return null;
  const pin: google.maps.Symbol = {
    path: google.maps.SymbolPath.CIRCLE,
    scale: 6,
    fillColor: "#a8322a",
    fillOpacity: 1,
    strokeColor: "#f7f3ed",
    strokeWeight: 2,
  };
  return (
    <>
      <FitBounds homes={homes} />
      {homes.map((h) => (
        <Marker
          key={h.href}
          position={{ lat: h.lat, lng: h.lng }}
          title={`${h.price}, ${h.address}`}
          icon={pin}
          onClick={() => setOpen(h)}
        />
      ))}
      {open && (
        <InfoWindow
          position={{ lat: open.lat, lng: open.lng }}
          onCloseClick={() => setOpen(null)}
          headerDisabled
        >
          <Link href={open.href} className="block w-52 text-rf-heading">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={open.image} alt="" className="w-full h-28 object-cover mb-2" />
            <span className="block font-serif text-lg">{open.price}</span>
            <span className="block text-xs text-rf-muted">
              {open.beds} bd · {open.baths} ba · {open.address}
            </span>
          </Link>
        </InfoWindow>
      )}
    </>
  );
}

export function GoogleResultsMap({ apiKey, homes }: { apiKey: string; homes: MapHome[] }) {
  return (
    <APIProvider apiKey={apiKey}>
      <Map
        className="h-full w-full"
        defaultCenter={{ lat: 34.02, lng: -118.45 }}
        defaultZoom={11}
        gestureHandling="cooperative"
        disableDefaultUI
        zoomControl
        styles={STYLES}
      >
        <Pins homes={homes} />
      </Map>
    </APIProvider>
  );
}
