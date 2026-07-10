import { useState, useEffect, useCallback } from 'react';
import Timeline from '../components/Timeline';
import AddEventModal from '../components/AddEventModal';

export default function TimelinePage({ author }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const fetchEvents = useCallback(async () => {
    try {
      const res = await fetch('/api/events');
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error('Eroare la încărcarea evenimentelor:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleAddEvent = async (eventData) => {
    const method = editingEvent ? 'PUT' : 'POST';
    const url = editingEvent ? `/api/events/${editingEvent.id}` : '/api/events';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...eventData, author }),
    });

    if (res.ok) {
      await fetchEvents();
      setShowModal(false);
      setEditingEvent(null);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Sigur vrei să ștergi acest eveniment?')) return;
    await fetch(`/api/events/${id}`, { method: 'DELETE' });
    await fetchEvents();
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
