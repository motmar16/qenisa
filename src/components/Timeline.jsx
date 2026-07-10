import EventCard from './EventCard';
import './Timeline.css';

function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('ro-RO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function daysSince(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  const now = new Date();
  const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
  if (diff < 0) return null;
  if (diff === 0) return 'Astăzi!';
  if (diff === 1) return 'Ieri';
  if (diff < 30) return `Acum ${diff} zile`;
  if (diff < 365) {
    const months = Math.floor(diff / 30);
    return `Acum ${months} ${months === 1 ? 'lună' : 'luni'}`;
  }
  const years = Math.floor(diff / 365);
  const remainingMonths = Math.floor((diff % 365) / 30);
  if (remainingMonths === 0) return `Acum ${years} ${years === 1 ? 'an' : 'ani'}`;
  return `Acum ${years} ${years === 1 ? 'an' : 'ani'} și ${remainingMonths} ${remainingMonths === 1 ? 'lună' : 'luni'}`;
}

export default function Timeline({ events, currentAuthor, onEdit, onDelete }) {
  if (events.length === 0) {
    return (
      <div className="timeline-empty">
        <div className="timeline-empty__icon">📖</div>
        <h2>Timeline-ul e gol</h2>
        <p>Adaugă primul eveniment sau aniversare!</p>
      </div>
    );
  }

  const anniversaries = events.filter((e) => e.type === 'anniversary');
  const regularEvents = events.filter((e) => e.type !== 'anniversary');

  return (
    <section className="timeline">
      {anniversaries.length > 0 && (
        <div className="timeline__section">
          <h2 className="timeline__heading">
            <span>🎉</span> Aniversări
          </h2>
          <div className="timeline__anniversaries">
            {anniversaries.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                formattedDate={formatDate(event.event_date)}
                timeAgo={daysSince(event.event_date)}
                isAnniversary
                currentAuthor={currentAuthor}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      )}

      <div className="timeline__section">
        <h2 className="timeline__heading">
          <span>💕</span> Evenimentele noastre
        </h2>
        <div className="timeline__track">
          {regularEvents.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              formattedDate={formatDate(event.event_date)}
              timeAgo={daysSince(event.event_date)}
              side={index % 2 === 0 ? 'left' : 'right'}
              currentAuthor={currentAuthor}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
