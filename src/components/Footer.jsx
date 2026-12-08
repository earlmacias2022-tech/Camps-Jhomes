import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import { ArrowRightIcon, ArrowUpIcon } from './Icons';
import '../styles/footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cta-band">
        <div className="footer-cta-copy">
          <h2>Make room for a little nature</h2>
          <p>
            Pine-sheltered stays, family packages, and daytime visits in
            Malaybalay City, Bukidnon.
          </p>
        </div>
        <a href="#contact" className="footer-cta-button">
          <span>Plan your visit</span>
          <ArrowRightIcon size={16} />
        </a>
      </div>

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
          <h3>Visit &amp; connect</h3>
          <a href="#contact">Contact us</a>
          <a href="#faq">FAQ</a>
          <a href="tel:+639338228939" className="tabular-nums">
            0933 822 8939
          </a>
          <Link to="/login">Admin sign in</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Camp J Homes · Malaybalay City, Bukidnon</p>
        <a href="#home" className="footer-back-top">
          <span>Back to top</span>
          <ArrowUpIcon size={16} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
