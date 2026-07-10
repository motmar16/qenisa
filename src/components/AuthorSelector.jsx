import './AuthorSelector.css';

const AUTHORS = [
  { id: 'marius', name: 'Marius', emoji: '🧑' },
  { id: 'deni', name: 'Deni', emoji: '👩' },
];

export default function AuthorSelector({ onSelect }) {
  return (
    <div className="author-selector">
      <div className="author-selector__card">
        <div className="author-selector__hearts">💕</div>
        <h1>Cine ești?</h1>
        <p>Alege utilizatorul pentru această sesiune</p>
        <div className="author-selector__buttons">
          {AUTHORS.map((a) => (
            <button
              key={a.id}
              className="author-selector__btn"
              onClick={() => onSelect(a.id)}
            >
              <span className="author-selector__emoji">{a.emoji}</span>
              <span>{a.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
