import './PlaceList.css';

const AUTHOR_LABELS = { marius: 'Marius', deni: 'Deni' };

function formatDate(dateStr) {
  if (!dateStr) return null;
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('ro-RO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function PlaceList({ places, currentAuthor, selectedPlaceId, onSelect, onEdit, onDelete }) {
  if (places.length === 0) {
    return (
      <div className="place-list place-list--empty">
        <div className="place-list__empty-icon">🗺️</div>
        <p>Niciun loc adăugat încă.</p>
        <p className="place-list__hint">Click pe hartă sau apasă „Adaugă un loc”</p>
      </div>
    );
  }

  return (
    <div className="place-list">
      <h3 className="place-list__title">
        {places.length} {places.length === 1 ? 'loc' : 'locuri'}
      </h3>
      <ul>
        {places.map((place) => {
          const canEdit = currentAuthor === place.author;
          return (
            <li
              key={place.id}
              className={`place-list__item ${selectedPlaceId === place.id ? 'selected' : ''}`}
              onClick={() => onSelect(place.id)}
            >
              <span className="place-list__emoji">{place.emoji}</span>
              <div className="place-list__info">
                <strong>{place.name}</strong>
                {place.description && <p>{place.description}</p>}
                <div className="place-list__meta">
                  {place.visit_date && <time>{formatDate(place.visit_date)}</time>}
                  <span>de {AUTHOR_LABELS[place.author] || place.author}</span>
                </div>
              </div>
              {canEdit && (
                <div className="place-list__actions" onClick={(e) => e.stopPropagation()}>
                  <button onClick={() => onEdit(place)} title="Editează">✏️</button>
                  <button onClick={() => onDelete(place.id)} title="Șterge">🗑️</button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
