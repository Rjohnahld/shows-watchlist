import { Link, useLocation } from 'wouter';
import { useWatchlist } from '../atoms/WatchlistStore';

export default function Navbar() {
  const [location] = useLocation();
  const { watchlist } = useWatchlist();

  const navLink = (path, label) => (
    <li className="nav-item">
      <Link href={path} className={`nav-link ${location === path ? 'active' : ''}`}>
        {label}
      </Link>
    </li>
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link href="/" className="navbar-brand">Watchlist</Link>
        <button className="navbar-toggler" type="button"
          data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto">
            {navLink('/', 'Home')}
            {navLink('/browse', 'Browse')}
            {navLink('/watchlist', (
              <>My Watchlist <span className="badge text-bg-primary ms-1">{watchlist.length}</span></>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}