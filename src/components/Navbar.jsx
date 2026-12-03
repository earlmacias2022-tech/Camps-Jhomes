import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import '../styles/homepage.css';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="#home">
          <img src={logo} alt="CampJHomes Logo" className="navbar-logo-image" />
        </a>

        <nav className="navbar-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#accommodations">Accommodations</a>
          <a href="#day-tour">Day Tour</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

        <Link to="/accommodations" className="navbar-button">
          Book Now
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
