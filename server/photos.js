import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = join(__dirname, 'photos.json');
const uploadsPath = join(__dirname, '..', 'uploads');

const seedPhotos = [];

function load() {
  if (!existsSync(dataPath)) {
    save(seedPhotos);
    return [...seedPhotos];
  }
  return JSON.parse(readFileSync(dataPath, 'utf-8'));
}

function save(photos) {
  writeFileSync(dataPath, JSON.stringify(photos, null, 2), 'utf-8');
}

let photos = load();
let nextId = Math.max(0, ...photos.map((p) => p.id)) + 1;

export function getAllPhotos() {
  return [...photos].sort((a, b) => (b.photo_date || b.created_at).localeCompare(a.photo_date || a.created_at));
}

export function createPhoto(data) {
  const photo = {
    id: nextId++,
    filename: data.filename,
    caption: data.caption || '',
    photo_date: data.photo_date || '',
    author: data.author,
    created_at: new Date().toISOString(),
  };
  photos.push(photo);
  save(photos);
  return photo;
}

export function updatePhoto(id, data) {
  const index = photos.findIndex((p) => p.id === Number(id));
  if (index === -1) return null;

  photos[index] = { ...photos[index], ...data, id: photos[index].id };
  save(photos);
  return photos[index];
}

export function deletePhoto(id) {
  const numId = Number(id);
  const index = photos.findIndex((p) => p.id === numId);
  if (index === -1) return null;

  const photo = photos[index];
  const filePath = join(uploadsPath, photo.filename);
  if (existsSync(filePath)) {
    unlinkSync(filePath);
  }

  photos.splice(index, 1);
  save(photos);
  return photo;
}

export { uploadsPath };
