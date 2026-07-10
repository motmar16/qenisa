import { useState } from 'react';
import './AddEventModal.css';

const EMOJI_OPTIONS = ['💕', '✨', '🎉', '😂', '🌍', '🍳', '💝', '🌸', '💖', '🎂', '📸', '☀️', '🌙', '🎵', '💫'];

export default function AddEventModal({ onClose, onSubmit, editingEvent, author }) {
  const [form, setForm] = useState({
    title: editingEvent?.title || '',
    description: editingEvent?.description || '',
    event_date: editingEvent?.event_date || new Date().toISOString().split('T')[0],
    type: editingEvent?.type || 'event',
    emoji: editingEvent?.emoji || '💕',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true);
    await onSubmit(form);
    setSubmitting(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Închide">
          ×
        </button>

        <h2 className="modal__title">
          {editingEvent ? 'Editează evenimentul' : 'Adaugă un eveniment nou'}
        </h2>

        <form onSubmit={handleSubmit} className="modal__form">
          <div className="form-group">
            <label htmlFor="type">Tip</label>
            <div className="form-type-toggle">
              <button
                type="button"
                className={form.type === 'event' ? 'active' : ''}
                onClick={() => setForm({ ...form, type: 'event' })}
              >
                💕 Eveniment
              </button>
              <button
                type="button"
                className={form.type === 'anniversary' ? 'active' : ''}
                onClick={() => setForm({ ...form, type: 'anniversary' })}
              >
                🎉 Aniversare
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="title">Titlu *</label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="Ex: Prima noastră călătorie"
              required
              maxLength={100}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Descriere</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Spune povestea acestui moment..."
              rows={3}
              maxLength={500}
            />
          </div>

          <div className="form-group">
            <label htmlFor="event_date">Data *</label>
            <input
              id="event_date"
              name="event_date"
              type="date"
              value={form.event_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Emoji</label>
            <div className="form-emoji-picker">
              {EMOJI_OPTIONS.map((e) => (
                <button
                  key={e}
                  type="button"
                  className={`form-emoji-btn ${form.emoji === e ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, emoji: e })}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="modal__submit" disabled={submitting}>
            {submitting
              ? 'Se salvează...'
              : editingEvent
                ? 'Salvează modificările'
                : `Adaugă ca ${author === 'marius' ? 'Marius' : 'Deni'}`}
          </button>
        </form>
      </div>
    </div>
  );
}
