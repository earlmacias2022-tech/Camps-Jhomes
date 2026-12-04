import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import { ArrowRightIcon, ArrowUpIcon } from './Icons';
import '../styles/footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" aria-label="Camp J Homes home">
            <img src={logo} alt="Camp J Homes" />
          </a>
          <p>
            A quiet place to slow down, reconnect with nature, and spend time
            with family and friends in Malaybalay.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#about">About us</a>
          <a href="#accommodations">Accommodations</a>
          <a href="#day-tour">Day tour</a>
          <a href="#gallery">Gallery</a>
        </div>

        <div className="footer-column">
          <h3>Get in touch</h3>
          <a href="#contact">Contact us</a>
          <a href="#faq">FAQ</a>
          <Link to="/login">Sign in</Link>
          <p>Malaybalay City, Bukidnon</p>
        </div>

        <div className="footer-cta">
          <span>Your next escape</span>
          <h3>Make room for a little nature</h3>
          <a href="#contact">
            Plan your visit
            <ArrowRightIcon size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Camp J Homes. All rights reserved.</p>
        <a href="#home" className="footer-back-top">
          Back to top
          <ArrowUpIcon size={16} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
