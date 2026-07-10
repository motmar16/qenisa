# 💕 qenisa — Povestea noastră

Un website cadou cu timeline interactiv și hartă de călătorii.

## Funcționalități

- **Header animat** — video personalizat qenisa
- **Timeline vizual** — evenimente importante și aniversări
- **Hartă interactivă** — locurile în care ați călătorit împreună
- **Adăugare pentru amândoi** — Marius și Deni pot adăuga evenimente și locuri
- **Căutare locuri** — găsește orașe pe hartă automat

## Pornire rapidă

```bash
npm install
npm run dev
```

Deschide **http://localhost:5173**

## Pagini

- **/** — Timeline cu evenimente și aniversări
- **/harta** — Harta cu locurile vizitate
- **/album** — Album foto cu upload

## Animație header

Animația din colțul stânga-sus arată cum litera **d** din „denisa" cade și devine **q** → „qenisa". Rulează în buclă, fără background.

## Personalizare

### Evenimente inițiale
Editează `server/db.js` → array-ul `seedEvents`

### Locuri inițiale
Editează `server/places.js` → array-ul `seedPlaces`

## Build pentru producție

```bash
npm run build
npm start
```

## Tehnologii

- React + Vite + React Router
- Express + JSON storage
- Leaflet + OpenStreetMap
