import { Link, useLocation } from 'wouter';

export default function Navbar() {
  const [location] = useLocation();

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
        <Link href="/" className="navbar-brand">📺 Watchlist</Link>
        <button className="navbar-toggler" type="button"
          data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto">
            {navLink('/', 'Home')}
            {navLink('/browse', 'Browse')}
            {navLink('/watchlist', 'My Watchlist')}
          </ul>
        </div>
      </div>
    </nav>
  );
}