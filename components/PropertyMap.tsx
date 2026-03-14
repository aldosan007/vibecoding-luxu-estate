"use client";

import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useState } from 'react';

// For default icons it requires public/marker-icon.png, but we'll use a custom div icon to match the design.
const customIcon = new L.DivIcon({
  className: 'custom-marker',
  html: `<div class="w-8 h-8 bg-mosque rounded-full border-4 border-white shadow-lg flex items-center justify-center">
            <span class="material-icons text-white text-sm">home</span>
         </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

function RecenterAutomatically({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng]);
  }, [lat, lng, map]);
  return null;
}

interface PropertyMapProps {
  locationString: string; 
  lat?: number | null;
  lng?: number | null;
}

export default function PropertyMap({ locationString, lat, lng }: PropertyMapProps) {
  // Use DB coordinates otherwise fallback to mock Palo Alto coordinates
  const position: [number, number] = [lat ?? 37.4419, lng ?? -122.1430];

  return (
    <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 z-0">
      <MapContainer center={position} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        <Marker position={position} icon={customIcon} />
        {lat && lng && <RecenterAutomatically lat={lat} lng={lng} />}
      </MapContainer>
      <a
        href={`https://maps.google.com/?q=${encodeURIComponent(locationString)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-2 right-2 bg-white/90 text-xs font-medium px-2 py-1 rounded shadow-sm text-nordic hover:text-mosque z-[400]"
      >
        View on Map
      </a>
    </div>
  );
}
