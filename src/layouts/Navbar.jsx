import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <Link className="brand" to="/#name"><span aria-hidden="true">EN</span>Eden Nagar</Link>
        <nav aria-label="Portfolio sections">
          <Link to="/#research">Research</Link>
          <Link to="/#background">Background</Link>
        </nav>
      </div>
    </header>
  );
}
