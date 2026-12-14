
import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./FloodMap.css";

import type { FloodLocation } from "../services/inventory";

interface FloodMapProps {
  locations: FloodLocation[];
}

function MapBounds({ locations }: FloodMapProps) {
  const map = useMap();

  useEffect(() => {
    if (locations.length === 0) return;

    const bounds = L.latLngBounds(
      locations.map((location) => [
        location.latitude,
        location.longitude,
      ])
    );

    map.fitBounds(bounds, { padding: [35, 35], maxZoom: 13 });
  }, [locations, map]);

  return null;
}

export default function FloodMap({ locations }: FloodMapProps) {
  const bengaluruCenter: [number, number] = [12.9716, 77.5946];

  return (
    <div className="flood-map-container">
      <div className="flood-map-header">
        <div>
          <h3>Bengaluru vulnerability map</h3>
          <p>BBMP / KSRSAC mapped reference locations</p>
        </div>
        <span className="map-location-count">
          {locations.length} locations
        </span>
      </div>

      <MapContainer
        center={bengaluruCenter}
        zoom={11}
        scrollWheelZoom={true}
        className="flood-leaflet-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapBounds locations={locations} />

        {locations.map((location) => {
          const isLowLying =
            location.vulnerability_type
              .toLowerCase()
              .includes("low-lying");

          return (
            <CircleMarker
              key={location.id}
              center={[location.latitude, location.longitude]}
              radius={6}
              pathOptions={{
                color: isLowLying ? "#bd8b36" : "#d65f4d",
                fillColor: isLowLying ? "#e4b85f" : "#e97865",
                fillOpacity: 0.8,
                weight: 1.5,
              }}
            >
              <Popup>
                <div className="flood-map-popup">
                  <strong>{location.name}</strong>
                  <span
                    className={
                      isLowLying
                        ? "popup-type low-lying"
                        : "popup-type flood-prone"
                    }
                  >
                    {location.vulnerability_type}
                  </span>
                  <small>
                    Latitude: {location.latitude.toFixed(5)}
                  </small>
                  <small>
                    Longitude: {location.longitude.toFixed(5)}
                  </small>
                  <small>
                    Source: {location.provenance.source_publisher}
                  </small>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      <div className="flood-map-legend">
        <span>
          <i className="legend-dot low-lying-dot" />
          Low-lying areas
        </span>
        <span>
          <i className="legend-dot flood-prone-dot" />
          Flood-prone locations
        </span>
      </div>
    </div>
  );
}
