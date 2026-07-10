import { useState, useEffect, useCallback } from 'react';
import Timeline from '../components/Timeline';
import AddEventModal from '../components/AddEventModal';
import { fetchEvents, createEvent, updateEvent, deleteEvent } from '../lib/events';
import { isSupabaseConfigured } from '../lib/supabase';

export default function TimelinePage({ author }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [error, setError] = useState('');

  const loadEvents = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    try {
      setError('');
      const data = await fetchEvents();
      setEvents(data);
    } catch (err) {
      console.error('Eroare la încărcarea evenimentelor:', err);
      setError('Nu am putut încărca evenimentele. Verifică configurarea Supabase.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const handleAddEvent = async (eventData) => {
    try {
      if (editingEvent) {
        await updateEvent(editingEvent.id, { ...eventData, author }, editingEvent.photo_path);
      } else {
        await createEvent({ ...eventData, author });
      }
      await loadEvents();
      setShowModal(false);
      setEditingEvent(null);
    } catch (err) {
      console.error('Eroare la salvare:', err);
      alert(err.message || 'Nu am putut salva evenimentul.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Sigur vrei să ștergi acest eveniment?')) return;
    try {
      await deleteEvent(id);
      await loadEvents();
    } catch (err) {
      console.error('Eroare la ștergere:', err);
      alert('Nu am putut șterge evenimentul.');
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setShowModal(true);
  };

  return (
    <>
      <div className="page-intro">
        <h2>Povestea noastră</h2>
        <p>Fiecare moment contează. Aici păstrăm amintirile care ne fac să zâmbim.</p>
      </div>

      <div className="page-actions">
        <button
          className="page-actions__btn"
          onClick={() => { setEditingEvent(null); setShowModal(true); }}
        >
          <span>+</span> Adaugă un eveniment
        </button>
      </div>

      <main className="main-content">
        {error && <p className="config-error">{error}</p>}
        {loading ? (
          <div className="loading">
            <div className="loading-heart">💕</div>
            <p>Se încarcă amintirile noastre...</p>
          </div>
        ) : (
          <Timeline
            events={events}
            currentAuthor={author}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      {showModal && (
        <AddEventModal
          onClose={() => { setShowModal(false); setEditingEvent(null); }}
          onSubmit={handleAddEvent}
          editingEvent={editingEvent}
          author={author}
        />
      )}
    </>
  );
}
