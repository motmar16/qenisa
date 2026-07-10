import { Outlet } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import './Layout.css';

export default function Layout({ author, onSwitchAuthor }) {
  return (
    <>
      <SiteHeader author={author} />
      <Outlet />
      <footer className="footer">
        <p>qenisa — făcut cu 💕</p>
        <button className="switch-author" onClick={onSwitchAuthor}>
          Schimbă utilizatorul
        </button>
      </footer>
    </>
  );
}
