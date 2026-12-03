import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import '../styles/App.css'

function Navbar() {
  return (
     <header className="navbar">
      <div className="navbar-container">
        <Link to="/">
         <img src={logo} alt="CampJHomes Logo" className="navbar-logo-image" />
        </Link>

        <nav className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/accommodations">Accommodations</Link>
           <Link to="/about">About</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <Link to="/accommodations" className="navbar-button">
          Book Now
        </Link>

      </div>
    </header>
  );
}

export default Navbar;