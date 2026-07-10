import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PasswordGate, { isSiteAuthenticated } from './components/PasswordGate';
import AuthorSelector from './components/AuthorSelector';
import Layout from './components/Layout';
import TimelinePage from './pages/TimelinePage';
import MapPage from './pages/MapPage';
import AlbumPage from './pages/AlbumPage';
import './App.css';

function App() {
  const [authenticated, setAuthenticated] = useState(() => isSiteAuthenticated());
  const [author, setAuthor] = useState(() => {
    return localStorage.getItem('timeline-author') || '';
  });

  useEffect(() => {
    if (author) {
      localStorage.setItem('timeline-author', author);
    }
  }, [author]);

  if (!authenticated) {
    return <PasswordGate onSuccess={() => setAuthenticated(true)} />;
  }

  if (!author) {
    return <AuthorSelector onSelect={setAuthor} />;
  }

  return (
    <BrowserRouter>
      <div className="app">
        <div className="floating-hearts" aria-hidden="true">
          {['💕', '✨', '💖', '🌸', '💫'].map((h, i) => (
            <span key={i} className="floating-heart" style={{ '--i': i }}>
              {h}
            </span>
          ))}
        </div>

        <Routes>
          <Route element={<Layout author={author} onSwitchAuthor={() => setAuthor('')} />}>
            <Route index element={<TimelinePage author={author} />} />
            <Route path="harta" element={<MapPage author={author} />} />
            <Route path="album" element={<AlbumPage author={author} />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
