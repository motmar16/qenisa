import { readFileSync, writeFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = join(__dirname, 'events.json');

const seedEvents = [
  { id: 1, title: 'Prima noastră întâlnire', description: 'Ziua în care totul a început... și știam că e ceva special.', event_date: '2024-01-15', type: 'event', author: 'marius', emoji: '✨', created_at: new Date().toISOString() },
  { id: 2, title: 'Prima dată când am râs împreună', description: 'Am râs atât de mult încât timpul a dispărut.', event_date: '2024-02-20', type: 'event', author: 'deni', emoji: '😂', created_at: new Date().toISOString() },
  { id: 3, title: 'Prima călătorie împreună', description: 'Aventura noastră abia începea.', event_date: '2024-05-10', type: 'event', author: 'marius', emoji: '🌍', created_at: new Date().toISOString() },
  { id: 4, title: '6 luni împreună', description: 'Jumătate de an de amintiri frumoase!', event_date: '2024-07-15', type: 'anniversary', author: 'marius', emoji: '🎉', created_at: new Date().toISOString() },
  { id: 5, title: 'Prima dată când am gătit împreună', description: 'Chiar dacă a ieșit haos, a fost perfect.', event_date: '2024-08-22', type: 'event', author: 'deni', emoji: '🍳', created_at: new Date().toISOString() },
  { id: 6, title: '1 an împreună', description: 'Un an de iubire, râsete și momente de neuitat.', event_date: '2025-01-15', type: 'anniversary', author: 'marius', emoji: '💝', created_at: new Date().toISOString() },
];

function load() {
  if (!existsSync(dataPath)) {
    save(seedEvents);
    return [...seedEvents];
  }
  return JSON.parse(readFileSync(dataPath, 'utf-8'));
}

function save(events) {
  writeFileSync(dataPath, JSON.stringify(events, null, 2), 'utf-8');
}

let events = load();
let nextId = Math.max(0, ...events.map((e) => e.id)) + 1;

export function getAllEvents() {
  return [...events].sort((a, b) => a.event_date.localeCompare(b.event_date));
}

export function createEvent(data) {
  const event = {
    id: nextId++,
    title: data.title,
    description: data.description || '',
    event_date: data.event_date,
    type: data.type || 'event',
    author: data.author,
    emoji: data.emoji || '💕',
    created_at: new Date().toISOString(),
  };
  events.push(event);
  save(events);
  return event;
}

export function updateEvent(id, data) {
  const index = events.findIndex((e) => e.id === Number(id));
  if (index === -1) return null;

  events[index] = { ...events[index], ...data, id: events[index].id };
  save(events);
  return events[index];
}

export function deleteEvent(id) {
  const numId = Number(id);
  const index = events.findIndex((e) => e.id === numId);
  if (index === -1) return false;
  events.splice(index, 1);
  save(events);
  return true;
}
