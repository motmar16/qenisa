import { useState, useEffect, useCallback } from 'react';
import TravelMap from '../components/TravelMap';
import AddPlaceModal from '../components/AddPlaceModal';
import PlaceList from '../components/PlaceList';
import { fetchPlaces, createPlace, updatePlace, deletePlace } from '../lib/places';
import { isSupabaseConfigured } from '../lib/supabase';
import './MapPage.css';

export default function MapPage({ author }) {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPlace, setEditingPlace] = useState(null);
  const [clickedCoords, setClickedCoords] = useState(null);
  const [selectedPlaceId, setSelectedPlaceId] = useState(null);
  const [error, setError] = useState('');

  const loadPlaces = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    try {
      setError('');
      const data = await fetchPlaces();
      setPlaces(data);
    } catch (err) {
      console.error('Eroare la încărcarea locurilor:', err);
      setError('Nu am putut încărca locurile. Verifică configurarea Supabase.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPlaces();
  }, [loadPlaces]);

  const openAddModal = (coords = null) => {
    setEditingPlace(null);
    setClickedCoords(coords);
    setShowModal(true);
  };

  const handleSubmit = async (placeData) => {
    try {
      if (editingPlace) {
        await updatePlace(editingPlace.id, { ...placeData, author });
      } else {
        await createPlace({ ...placeData, author });
      }
      await loadPlaces();
      setShowModal(false);
      setEditingPlace(null);
      setClickedCoords(null);
    } catch (err) {
      console.error('Eroare la salvare:', err);
      alert('Nu am putut salva locul.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Sigur vrei să ștergi acest loc?')) return;
    try {
      await deletePlace(id);
      await loadPlaces();
      if (selectedPlaceId === id) setSelectedPlaceId(null);
    } catch (err) {
      console.error('Eroare la ștergere:', err);
      alert('Nu am putut șterge locul.');
    }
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

      {error && <p className="config-error">{error}</p>}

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
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>

        <aside className="map-page__sidebar">
          <PlaceList
            places={places}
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
