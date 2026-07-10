import { useState } from 'react';
import './AddPlaceModal.css';

const EMOJI_OPTIONS = ['📍', '🏙️', '🏔️', '🏖️', '✈️', '🚂', '🌍', '🌅', '🏰', '🌸', '☕', '🎡'];

async function searchLocation(query) {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`,
    { headers: { 'Accept-Language': 'ro' } }
  );
  return res.json();
}

export default function AddPlaceModal({ onClose, onSubmit, editingPlace, coords, author }) {
  const [form, setForm] = useState({
    name: editingPlace?.name || '',
    description: editingPlace?.description || '',
    lat: editingPlace?.lat ?? coords?.lat ?? '',
    lng: editingPlace?.lng ?? coords?.lng ?? '',
    visit_date: editingPlace?.visit_date || '',
    emoji: editingPlace?.emoji || '📍',
  });
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = async () => {
    if (!search.trim()) return;
    setSearching(true);
    try {
      const results = await searchLocation(search);
      setSearchResults(results);
    } catch {
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  };

  const selectResult = (result) => {
    setForm({
      ...form,
      name: form.name || result.display_name.split(',')[0],
      lat: parseFloat(result.lat),
      lng: parseFloat(result.lon),
    });
    setSearchResults([]);
    setSearch('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.lat === '' || form.lng === '') return;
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
          {editingPlace ? 'Editează locul' : 'Adaugă un loc nou'}
        </h2>

        <form onSubmit={handleSubmit} className="modal__form">
          <div className="form-group">
            <label>Caută locul</label>
            <div className="form-search">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Ex: Paris, Roma, Brașov..."
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleSearch())}
              />
              <button type="button" onClick={handleSearch} disabled={searching}>
                {searching ? '...' : '🔍'}
              </button>
            </div>
            {searchResults.length > 0 && (
              <ul className="form-search-results">
                {searchResults.map((r) => (
                  <li key={r.place_id}>
                    <button type="button" onClick={() => selectResult(r)}>
                      {r.display_name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="name">Nume *</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Ex: Paris"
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
              placeholder="Ce am făcut acolo, ce ne-a plăcut..."
              rows={2}
              maxLength={500}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="lat">Latitudine *</label>
              <input
                id="lat"
                name="lat"
                type="number"
                step="any"
                value={form.lat}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="lng">Longitudine *</label>
              <input
                id="lng"
                name="lng"
                type="number"
                step="any"
                value={form.lng}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="visit_date">Data vizitei</label>
            <input
              id="visit_date"
              name="visit_date"
              type="date"
              value={form.visit_date}
              onChange={handleChange}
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
              : editingPlace
                ? 'Salvează modificările'
                : `Adaugă ca ${author === 'marius' ? 'Marius' : 'Deni'}`}
          </button>
        </form>
      </div>
    </div>
  );
}
