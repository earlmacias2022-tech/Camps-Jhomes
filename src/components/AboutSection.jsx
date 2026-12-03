import '../styles/about.css';

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-visual">
          <img
            src="/herobg.jpg"
            alt="Scenic view of the Camp J Homes surroundings"
            loading="lazy"
          />
          <div className="about-visual-note">
            <span className="about-note-label">YOUR NATURE ESCAPE</span>
            <p>A little time away can make a meaningful difference.</p>
          </div>
        </div>

        <div className="about-content">
          <span className="about-eyebrow">GET TO KNOW US</span>
          <h2>A place to pause, breathe, and reconnect.</h2>
          <p className="about-lead">
            Welcome to Camp J Homes, where you can enjoy the peace and cozy
            weather of Malaybalay.
          </p>
          <p className="about-description">
            Whether you are planning a simple camping trip, spending time with
            family, or taking a break with friends, Camp J Homes offers a
            relaxing place to enjoy the outdoors at your own pace.
          </p>

          <div className="about-highlights">
            <div className="about-highlight">
              <span className="about-highlight-mark">01</span>
              <div>
                <h3>Reconnect with nature</h3>
                <p>Slow down and enjoy a change of scenery.</p>
              </div>
            </div>
            <div className="about-highlight">
              <span className="about-highlight-mark">02</span>
              <div>
                <h3>Make time for people</h3>
                <p>Share simple moments with family and friends.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
