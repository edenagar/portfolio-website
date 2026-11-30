import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <Link className="brand" to="/#name" aria-label="Eden Nagar, home">
          <svg aria-hidden="true" width="32" height="26" viewBox="0 0 32 26" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round"><path d="M15 5H3v16h12M3 13h9M18 21V5l11 16V5" /></svg>
        </Link>
        <nav aria-label="Portfolio sections">
          <Link to="/#research">Research</Link>
          <Link to="/#projects">Projects</Link>
          <Link to="/#background">Experience</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
