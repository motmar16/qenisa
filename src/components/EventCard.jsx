import './EventCard.css';

const AUTHOR_LABELS = { marius: 'Marius', deni: 'Deni' };

export default function EventCard({
  event,
  formattedDate,
  timeAgo,
  isAnniversary,
  side,
  currentAuthor,
  onEdit,
  onDelete,
}) {
  const canEdit = currentAuthor === event.author;

  if (isAnniversary) {
    return (
      <div className="event-card event-card--anniversary">
        <div className="event-card__emoji">{event.emoji}</div>
        <div className="event-card__body">
          <span className="event-card__badge">Aniversare</span>
          <h3 className="event-card__title">{event.title}</h3>
          {event.description && (
            <p className="event-card__desc">{event.description}</p>
          )}
          <div className="event-card__meta">
            <time>{formattedDate}</time>
            {timeAgo && <span className="event-card__ago">{timeAgo}</span>}
          </div>
          <span className="event-card__author">
            de {AUTHOR_LABELS[event.author] || event.author}
          </span>
        </div>
        {canEdit && (
          <div className="event-card__actions">
            <button onClick={() => onEdit(event)} title="Editează">✏️</button>
            <button onClick={() => onDelete(event.id)} title="Șterge">🗑️</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`event-card event-card--timeline event-card--${side}`}>
      <div className="event-card__dot">
        <span>{event.emoji}</span>
      </div>
      <div className="event-card__content">
        <h3 className="event-card__title">{event.title}</h3>
        {event.description && (
          <p className="event-card__desc">{event.description}</p>
        )}
        <div className="event-card__meta">
          <time>{formattedDate}</time>
          {timeAgo && <span className="event-card__ago">{timeAgo}</span>}
        </div>
        <span className="event-card__author">
          de {AUTHOR_LABELS[event.author] || event.author}
        </span>
        {canEdit && (
          <div className="event-card__actions">
            <button onClick={() => onEdit(event)} title="Editează">✏️</button>
            <button onClick={() => onDelete(event.id)} title="Șterge">🗑️</button>
          </div>
        )}
      </div>
    </div>
  );
}
