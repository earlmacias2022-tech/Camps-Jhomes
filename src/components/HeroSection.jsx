import { Link } from 'react-router-dom';
import SplitText from './SplitText';
import '../styles/homepage.css'

function HeroSection() {
  return (
    <section className="hero-content">
      <p className="hero-kicker">A PLACE TO SLOW DOWN AND RECONNECT</p>

      {/* SplitText is your existing animated heading component.
          We are reusing it here instead of creating another animation. */}
      <SplitText
        text="YOUR NEXT ADVENTURE STARTS HERE."
        tag="h1"
        className="hero-title"
        effect="rise"
        splitType="words"
        delay={100}
        duration={1}
        staggerFrom="start"
        trigger="view"
        hoverEffect="none"
        loop={false}
        mask={false}
        textAlign="left"
      />

      <p className="hero-description">
        Take a break from the everyday and make room for fresh air,
        beautiful surroundings, and moments worth remembering.
      </p>

      <div className="hero-actions">
        {/* Link changes the page through React Router without reloading the website. */}
        <Link to="/accommodations" className="hero-button hero-button-primary">
          Explore Accommodations
          <span aria-hidden="true">↗</span>
        </Link>

        <Link to="/about" className="hero-button hero-button-secondary">
          Discover CampJHomes
        </Link>
      </div>
    </section>
  );
}

export default HeroSection;
