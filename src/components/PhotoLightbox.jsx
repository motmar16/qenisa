import './PhotoLightbox.css';

function formatDate(dateStr) {
  if (!dateStr) return null;
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('ro-RO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const AUTHOR_LABELS = { marius: 'Marius', deni: 'Deni' };

export default function PhotoLightbox({ photo, onClose, onDelete }) {
  return (
    <div className="lightbox" onClick={onClose}>
      <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox__close" onClick={onClose} aria-label="Închide">
          ×
        </button>
        <img src={`/uploads/${photo.filename}`} alt={photo.caption || 'Fotografie'} />
        <div className="lightbox__info">
          {photo.caption && <p className="lightbox__caption">{photo.caption}</p>}
          <div className="lightbox__meta">
            {photo.photo_date && <time>{formatDate(photo.photo_date)}</time>}
            <span>de {AUTHOR_LABELS[photo.author] || photo.author}</span>
          </div>
          {onDelete && (
            <button className="lightbox__delete" onClick={onDelete}>
              Șterge fotografia
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
