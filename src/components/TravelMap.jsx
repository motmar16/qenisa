import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './TravelMap.css';

function createEmojiIcon(emoji, isSelected) {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div class="custom-marker__pin ${isSelected ? 'selected' : ''}"><span>${emoji}</span></div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
}

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

function FitBounds({ places }) {
  const map = useMap();

  useEffect(() => {
    if (places.length === 0) return;
    const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
  }, [places, map]);

  return null;
}

function FlyToSelected({ places, selectedPlaceId }) {
  const map = useMap();

  useEffect(() => {
    if (!selectedPlaceId) return;
    const place = places.find((p) => p.id === selectedPlaceId);
    if (place) {
      map.flyTo([place.lat, place.lng], 12, { duration: 1 });
    }
  }, [selectedPlaceId, places, map]);

  return null;
}

export default function TravelMap({
  places,
  selectedPlaceId,
  onMapClick,
  onMarkerClick,
  onEdit,
  onDelete,
}) {
  const defaultCenter = [45.9432, 24.9668];
  const defaultZoom = places.length > 0 ? 6 : 5;

  return (
    <MapContainer
      center={defaultCenter}
      zoom={defaultZoom}
      className="travel-map"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapClickHandler onMapClick={onMapClick} />
      <FitBounds places={places} />
      <FlyToSelected places={places} selectedPlaceId={selectedPlaceId} />

      {places.map((place) => (
        <Marker
          key={place.id}
          position={[place.lat, place.lng]}
          icon={createEmojiIcon(place.emoji, place.id === selectedPlaceId)}
          eventHandlers={{
            click: () => onMarkerClick(place.id),
          }}
        >
          <Popup>
            <div className="map-popup">
              <strong>{place.emoji} {place.name}</strong>
              {place.description && <p>{place.description}</p>}
              {place.visit_date && (
                <time>{new Date(place.visit_date + 'T00:00:00').toLocaleDateString('ro-RO')}</time>
              )}
              <div className="map-popup__actions">
                <button type="button" onClick={() => onEdit(place)}>✏️ Editează</button>
                <button
                  type="button"
                  className="map-popup__delete"
                  onClick={() => onDelete(place.id)}
                >
                  🗑️ Șterge
                </button>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
