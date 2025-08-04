import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import marker from "@/assets/images/icon-location.svg";
import { useEffect } from "react";
import { useMap } from "react-leaflet";

const ChangeMapView = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (coords[0] && coords[1]) {
      map.setView(coords, 13);
    }
  }, [coords, map]);
  return null;
};

const Map = ({ data }) => {
  const lat = data?.location?.lat;
  const lng = data?.location?.lng;

  if (!lat || !lng) return null;

  const position = [lat, lng];

  const myStyledIcon = L.divIcon({
    className: "my-leaflet-icon",
    html: `<div class="icon-wrapper"><img src="${marker}" alt="marker" /></div>`,
    iconSize: [32, 45],
    iconAnchor: [16, 45],
    popupAnchor: [-0, -76],
  });

  return (
    <MapContainer
      center={position}
      zoom={13}
      scrollWheelZoom={true}
      className="leaflet-container"
    >
      <ChangeMapView coords={position} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position} icon={myStyledIcon}>
        <Popup>{`IP: ${data?.ip}`}</Popup>
      </Marker>
    </MapContainer>
  );
};

export default Map;
