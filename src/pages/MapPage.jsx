import { useState, useEffect, useCallback } from 'react';
import TravelMap from '../components/TravelMap';
import AddPlaceModal from '../components/AddPlaceModal';
import PlaceList from '../components/PlaceList';
import './MapPage.css';

export default function MapPage({ author }) {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPlace, setEditingPlace] = useState(null);
  const [clickedCoords, setClickedCoords] = useState(null);
  const [selectedPlaceId, setSelectedPlaceId] = useState(null);

  const fetchPlaces = useCallback(async () => {
    try {
      const res = await fetch('/api/places');
      const data = await res.json();
      setPlaces(data);
    } catch (err) {
      console.error('Eroare la încărcarea locurilor:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlaces();
  }, [fetchPlaces]);

  const openAddModal = (coords = null) => {
    setEditingPlace(null);
    setClickedCoords(coords);
    setShowModal(true);
  };

  const handleSubmit = async (placeData) => {
    const method = editingPlace ? 'PUT' : 'POST';
    const url = editingPlace ? `/api/places/${editingPlace.id}` : '/api/places';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...placeData, author }),
    });

    if (res.ok) {
      await fetchPlaces();
      setShowModal(false);
      setEditingPlace(null);
      setClickedCoords(null);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Sigur vrei să ștergi acest loc?')) return;
    await fetch(`/api/places/${id}`, { method: 'DELETE' });
    await fetchPlaces();
    if (selectedPlaceId === id) setSelectedPlaceId(null);
  };

  const handleEdit = (place) => {
    setEditingPlace(place);
    setClickedCoords({ lat: place.lat, lng: place.lng });
    setShowModal(true);
  };

  return (
    <div className="map-page">
      <div className="map-page__header">
        <div>
          <h2>Harta noastră</h2>
          <p>Locurile în care am fost împreună — click pe hartă pentru a adăuga un loc nou</p>
        </div>
        <button className="page-actions__btn" onClick={() => openAddModal()}>
          <span>+</span> Adaugă un loc
        </button>
      </div>

      <div className="map-page__content">
        <div className="map-page__map">
          {loading ? (
            <div className="loading">
              <div className="loading-heart">🗺️</div>
              <p>Se încarcă harta...</p>
            </div>
          ) : (
            <TravelMap
              places={places}
              selectedPlaceId={selectedPlaceId}
              onMapClick={(coords) => openAddModal(coords)}
              onMarkerClick={setSelectedPlaceId}
            />
          )}
        </div>

        <aside className="map-page__sidebar">
          <PlaceList
            places={places}
            currentAuthor={author}
            selectedPlaceId={selectedPlaceId}
            onSelect={setSelectedPlaceId}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </aside>
      </div>

      {showModal && (
        <AddPlaceModal
          onClose={() => { setShowModal(false); setEditingPlace(null); setClickedCoords(null); }}
          onSubmit={handleSubmit}
          editingPlace={editingPlace}
          coords={clickedCoords}
          author={author}
        />
      )}
    </div>
  );
}
