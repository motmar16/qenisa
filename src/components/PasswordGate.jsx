import { useState } from 'react';
import './PasswordGate.css';

const SITE_PASSWORD = 'teiubesc123';
const AUTH_KEY = 'qenisa-authenticated';

export function isSiteAuthenticated() {
  return sessionStorage.getItem(AUTH_KEY) === 'true';
}

export function clearSiteAuth() {
  sessionStorage.removeItem(AUTH_KEY);
}

export default function PasswordGate({ onSuccess }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);

    setTimeout(() => {
      if (password === SITE_PASSWORD) {
        sessionStorage.setItem(AUTH_KEY, 'true');
        onSuccess();
      } else {
        setError(true);
        setPassword('');
      }
      setSubmitting(false);
    }, 300);
  };

  return (
    <div className="password-gate">
      <div className="password-gate__card">
        <div className="password-gate__icon">💕</div>
        <h1>qenisa</h1>
        <p>Introdu parola pentru a intra</p>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(false); }}
            placeholder="Parolă"
            autoFocus
            autoComplete="current-password"
          />
          {error && (
            <p className="password-gate__error">Parolă greșită. Încearcă din nou.</p>
          )}
          <button type="submit" disabled={!password || submitting}>
            {submitting ? 'Se verifică...' : 'Intră'}
          </button>
        </form>
      </div>
    </div>
  );
}
