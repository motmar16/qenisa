import { Outlet } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SupabaseBanner from './SupabaseBanner';
import './Layout.css';

export default function Layout({ author, onSwitchAuthor }) {
  return (
    <div className="layout">
      <SupabaseBanner />
      <SiteHeader author={author} />
      <div className="layout__content">
        <Outlet />
      </div>
      <footer className="footer">
        <p>qenisa — făcut cu 💕</p>
        <button className="switch-author" onClick={onSwitchAuthor}>
          Schimbă utilizatorul
        </button>
      </footer>
    </div>
  );
}
