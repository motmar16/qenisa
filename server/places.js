import { readFileSync, writeFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = join(__dirname, 'places.json');

const seedPlaces = [
  {
    id: 1,
    name: 'București',
    description: 'Acolo unde totul a început',
    lat: 44.4268,
    lng: 26.1025,
    visit_date: '2024-01-15',
    author: 'marius',
    emoji: '🏙️',
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'Brașov',
    description: 'Prima noastră escapadă la munte',
    lat: 45.6427,
    lng: 25.5887,
    visit_date: '2024-05-10',
    author: 'deni',
    emoji: '🏔️',
    created_at: new Date().toISOString(),
  },
];

function load() {
  if (!existsSync(dataPath)) {
    save(seedPlaces);
    return [...seedPlaces];
  }
  return JSON.parse(readFileSync(dataPath, 'utf-8'));
}

function save(places) {
  writeFileSync(dataPath, JSON.stringify(places, null, 2), 'utf-8');
}

let places = load();
let nextId = Math.max(0, ...places.map((p) => p.id)) + 1;

export function getAllPlaces() {
  return [...places].sort((a, b) => (a.visit_date || '').localeCompare(b.visit_date || ''));
}

export function createPlace(data) {
  const place = {
    id: nextId++,
    name: data.name,
    description: data.description || '',
    lat: Number(data.lat),
    lng: Number(data.lng),
    visit_date: data.visit_date || '',
    author: data.author,
    emoji: data.emoji || '📍',
    created_at: new Date().toISOString(),
  };
  places.push(place);
  save(places);
  return place;
}

export function updatePlace(id, data) {
  const index = places.findIndex((p) => p.id === Number(id));
  if (index === -1) return null;

  places[index] = {
    ...places[index],
    ...data,
    id: places[index].id,
    lat: data.lat !== undefined ? Number(data.lat) : places[index].lat,
    lng: data.lng !== undefined ? Number(data.lng) : places[index].lng,
  };
  save(places);
  return places[index];
}

export function deletePlace(id) {
  const numId = Number(id);
  const index = places.findIndex((p) => p.id === numId);
  if (index === -1) return false;
  places.splice(index, 1);
  save(places);
  return true;
}
