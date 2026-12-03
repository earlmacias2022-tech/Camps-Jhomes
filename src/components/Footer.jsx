import logo from '../assets/images/logo.png';
import '../styles/footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" aria-label="Camp J Homes home">
            <img src={logo} alt="Camp J Homes" />
          </a>
          <p>A quiet place to slow down, reconnect with nature, and make lasting memories in Malaybalay.</p>
        </div>

        <div className="footer-column">
          <h3>EXPLORE</h3>
          <a href="#home">Home</a>
          <a href="#about">About us</a>
          <a href="#accommodations">Accommodations</a>
          <a href="#day-tour">Day tour</a>
          <a href="#gallery">Gallery</a>
        </div>

        <div className="footer-column">
          <h3>GET IN TOUCH</h3>
          <a href="#contact">Contact us</a>
          <a href="#contact">Send an inquiry</a>
          <p>Malaybalay City, Bukidnon</p>
        </div>

        <div className="footer-cta">
          <span>YOUR NEXT ESCAPE</span>
          <h3>Make room for a little nature.</h3>
          <a href="#contact">Plan your visit <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Camp J Homes. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
