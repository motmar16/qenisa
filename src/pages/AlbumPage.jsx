import { useState, useEffect, useCallback, useRef } from 'react';
import PhotoLightbox from '../components/PhotoLightbox';
import { fetchPhotos, uploadPhoto, deletePhoto } from '../lib/photos';
import { isSupabaseConfigured } from '../lib/supabase';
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
  const [error, setError] = useState('');
  const fileRef = useRef(null);

  const loadPhotos = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    try {
      setError('');
      const data = await fetchPhotos();
      setPhotos(data);
    } catch (err) {
      console.error('Eroare la încărcarea fotografiilor:', err);
      setError('Nu am putut încărca albumul. Verifică configurarea Supabase.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPhotos();
  }, [loadPhotos]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      await uploadPhoto(file, { caption, photo_date: photoDate, author });
      setCaption('');
      setPhotoDate('');
      if (fileRef.current) fileRef.current.value = '';
      await loadPhotos();
    } catch (err) {
      console.error('Eroare la upload:', err);
      alert('Nu am putut încărca fotografia.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (photo) => {
    if (!confirm('Sigur vrei să ștergi această fotografie?')) return;
    try {
      await deletePhoto(photo);
      setLightboxPhoto(null);
      await loadPhotos();
    } catch (err) {
      console.error('Eroare la ștergere:', err);
      alert('Nu am putut șterge fotografia.');
    }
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

      {error && <p className="config-error">{error}</p>}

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
                src={photo.url}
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
                  onClick={(e) => { e.stopPropagation(); handleDelete(photo); }}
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
          onDelete={author === lightboxPhoto.author ? () => handleDelete(lightboxPhoto) : null}
        />
      )}
    </div>
  );
}
