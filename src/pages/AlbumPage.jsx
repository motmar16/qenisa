import { useState, useEffect, useCallback, useRef } from 'react';
import PhotoLightbox from '../components/PhotoLightbox';
import './AlbumPage.css';

const AUTHOR_LABELS = { marius: 'Marius', deni: 'Deni' };

function formatDate(dateStr) {
  if (!dateStr) return null;
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('ro-RO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function AlbumPage({ author }) {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [caption, setCaption] = useState('');
  const [photoDate, setPhotoDate] = useState('');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const fileRef = useRef(null);

  const fetchPhotos = useCallback(async () => {
    try {
      const res = await fetch('/api/photos');
      const data = await res.json();
      setPhotos(data);
    } catch (err) {
      console.error('Eroare la încărcarea fotografiilor:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('photo', file);
    formData.append('caption', caption);
    formData.append('photo_date', photoDate);
    formData.append('author', author);

    try {
      const res = await fetch('/api/photos', { method: 'POST', body: formData });
      if (res.ok) {
        setCaption('');
        setPhotoDate('');
        if (fileRef.current) fileRef.current.value = '';
        await fetchPhotos();
      }
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Sigur vrei să ștergi această fotografie?')) return;
    await fetch(`/api/photos/${id}`, { method: 'DELETE' });
    setLightboxPhoto(null);
    await fetchPhotos();
  };

  return (
    <div className="album-page">
      <div className="album-page__header">
        <div>
          <h2>Albumul nostru</h2>
          <p>Momentele capturate — amintiri pe care le păstrăm pentru totdeauna</p>
        </div>
      </div>

      <div className="album-page__upload">
        <div className="album-upload__fields">
          <input
            type="text"
            placeholder="Descriere (opțional)"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            maxLength={200}
          />
          <input
            type="date"
            value={photoDate}
            onChange={(e) => setPhotoDate(e.target.value)}
          />
        </div>
        <label className="album-upload__btn">
          {uploading ? 'Se încarcă...' : '📷 Adaugă o fotografie'}
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            onChange={handleUpload}
            disabled={uploading}
            hidden
          />
        </label>
      </div>

      {loading ? (
        <div className="loading">
          <div className="loading-heart">📸</div>
          <p>Se încarcă albumul...</p>
        </div>
      ) : photos.length === 0 ? (
        <div className="album-empty">
          <div className="album-empty__icon">📷</div>
          <h3>Albumul e gol</h3>
          <p>Adaugă prima fotografie din butonul de mai sus</p>
        </div>
      ) : (
        <div className="album-grid">
          {photos.map((photo) => (
            <article
              key={photo.id}
              className="album-card"
              onClick={() => setLightboxPhoto(photo)}
            >
              <img
                src={`/uploads/${photo.filename}`}
                alt={photo.caption || 'Fotografie'}
                loading="lazy"
              />
              <div className="album-card__overlay">
                {photo.caption && <p>{photo.caption}</p>}
                <div className="album-card__meta">
                  {photo.photo_date && <time>{formatDate(photo.photo_date)}</time>}
                  <span>{AUTHOR_LABELS[photo.author] || photo.author}</span>
                </div>
              </div>
              {author === photo.author && (
                <button
                  className="album-card__delete"
                  onClick={(e) => { e.stopPropagation(); handleDelete(photo.id); }}
                  title="Șterge"
                >
                  🗑️
                </button>
              )}
            </article>
          ))}
        </div>
      )}

      {lightboxPhoto && (
        <PhotoLightbox
          photo={lightboxPhoto}
          onClose={() => setLightboxPhoto(null)}
          onDelete={author === lightboxPhoto.author ? () => handleDelete(lightboxPhoto.id) : null}
        />
      )}
    </div>
  );
}
