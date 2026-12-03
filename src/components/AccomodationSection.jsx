import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import '../styles/homepage.css'

function AccommodationSection() {
  return (
    <section className="accommodation-section">
      <h2>Our Accommodations</h2>
      <div className="accommodation-grid">
        {/* Accommodation cards will be rendered here */}
      </div>
    </section>
  );
}

export default AccommodationSection;