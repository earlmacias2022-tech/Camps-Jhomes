import { ArrowRightIcon } from './Icons';
import '../styles/homepage.css';

function HeroSection() {
  return (
    <section className="hero-content">
      <p className="hero-kicker">Malaybalay City, Bukidnon</p>

      <h1 className="hero-title">
        Pine-sheltered stays and day tours in Bukidnon
      </h1>

      <p className="hero-description">
        Bring your own tent, book a private cabin or house, or spend the day
        surrounded by pine forest and mountain air.
      </p>

      <div className="hero-actions">
        <a href="#accommodations" className="hero-button hero-button-primary">
          Explore accommodations
          <ArrowRightIcon size={16} />
        </a>

        <a href="#about" className="hero-button hero-button-secondary">
          About Camp J Homes
        </a>
      </div>
    </section>
  );
}

export default HeroSection;
