import QenisaAnimation from './QenisaAnimation';
import Navbar from './Navbar';
import './SiteHeader.css';

const AUTHOR_NAMES = { marius: 'Marius', deni: 'Deni' };

export default function SiteHeader({ author }) {
  return (
    <header className="site-header">
      <QenisaAnimation />
      <Navbar />
      <p className="site-header__greeting">
        Salut, {AUTHOR_NAMES[author] || author}! 👋
      </p>
    </header>
  );
}
