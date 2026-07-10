import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { existsSync, mkdirSync } from 'fs';
import { extname, join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { getAllEvents, createEvent, updateEvent, deleteEvent } from './db.js';
import { getAllPlaces, createPlace, updatePlace, deletePlace } from './places.js';
import { getAllPhotos, createPhoto, updatePhoto, deletePhoto, uploadsPath } from './photos.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0';

if (!existsSync(uploadsPath)) {
  mkdirSync(uploadsPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: uploadsPath,
  filename: (req, file, cb) => {
    const ext = extname(file.originalname).toLowerCase();
    const name = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
    cb(null, name);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
    const ext = extname(file.originalname).toLowerCase();
    cb(null, allowed.includes(ext));
  },
});

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadsPath));

app.get('/api/events', (req, res) => {
  res.json(getAllEvents());
});

app.post('/api/events', (req, res) => {
  const { title, description, event_date, type, author, emoji } = req.body;

  if (!title || !event_date || !author) {
    return res.status(400).json({ error: 'Titlul, data și autorul sunt obligatorii.' });
  }

  const event = createEvent({ title, description, event_date, type, author, emoji });
  res.status(201).json(event);
});

app.put('/api/events/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, event_date, type, author, emoji } = req.body;

  const event = updateEvent(id, { title, description, event_date, type, author, emoji });
  if (!event) {
    return res.status(404).json({ error: 'Evenimentul nu a fost găsit.' });
  }

  res.json(event);
});

app.delete('/api/events/:id', (req, res) => {
  const success = deleteEvent(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Evenimentul nu a fost găsit.' });
  }
  res.json({ success: true });
});

app.get('/api/places', (req, res) => {
  res.json(getAllPlaces());
});

app.post('/api/places', (req, res) => {
  const { name, description, lat, lng, visit_date, author, emoji } = req.body;

  if (!name || lat === undefined || lng === undefined || !author) {
    return res.status(400).json({ error: 'Numele, coordonatele și autorul sunt obligatorii.' });
  }

  const place = createPlace({ name, description, lat, lng, visit_date, author, emoji });
  res.status(201).json(place);
});

app.put('/api/places/:id', (req, res) => {
  const { id } = req.params;
  const { name, description, lat, lng, visit_date, author, emoji } = req.body;

  const place = updatePlace(id, { name, description, lat, lng, visit_date, author, emoji });
  if (!place) {
    return res.status(404).json({ error: 'Locul nu a fost găsit.' });
  }

  res.json(place);
});

app.delete('/api/places/:id', (req, res) => {
  const success = deletePlace(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Locul nu a fost găsit.' });
  }
  res.json({ success: true });
});

app.get('/api/photos', (req, res) => {
  res.json(getAllPhotos());
});

app.post('/api/photos', upload.single('photo'), (req, res) => {
  const { caption, photo_date, author } = req.body;

  if (!req.file || !author) {
    return res.status(400).json({ error: 'Fotografia și autorul sunt obligatorii.' });
  }

  const photo = createPhoto({
    filename: req.file.filename,
    caption,
    photo_date,
    author,
  });
  res.status(201).json(photo);
});

app.put('/api/photos/:id', (req, res) => {
  const { caption, photo_date } = req.body;
  const photo = updatePhoto(req.params.id, { caption, photo_date });
  if (!photo) {
    return res.status(404).json({ error: 'Fotografia nu a fost găsită.' });
  }
  res.json(photo);
});

app.delete('/api/photos/:id', (req, res) => {
  const photo = deletePhoto(req.params.id);
  if (!photo) {
    return res.status(404).json({ error: 'Fotografia nu a fost găsită.' });
  }
  res.json({ success: true });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

const distPath = join(__dirname, '..', 'dist');
app.use(express.static(distPath));

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.sendFile(join(distPath, 'index.html'), (err) => {
    if (err) res.status(404).send('Build the frontend first: npm run build');
  });
});

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});
