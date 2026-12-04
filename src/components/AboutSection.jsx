import '../styles/about.css';

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-visual">
          <img
            src="/herobg.jpg"
            alt="A-frame timber cabin nestled among tall pine trees at Camp J Homes"
            loading="lazy"
          />
          <div className="about-visual-note">
            <span className="about-note-label">Camp J Homes</span>
            <p>A quiet hillside clearing built for unhurried stays</p>
          </div>
        </div>

        <div className="about-content">
          <span className="about-eyebrow">About the grounds</span>
          <h2>A quiet place to pause and reconnect</h2>
          <p className="about-description">
            Whether you are pitching a tent for the weekend, spending time with
            family, or stepping out for a day trip with friends, Camp J Homes
            gives you space to enjoy the outdoors at your own pace.
          </p>

          <div className="about-highlights">
            <div className="about-highlight">
              <span className="about-highlight-mark tabular-nums">01</span>
              <div>
                <h3>Reconnect with nature</h3>
                <p>Wake up beneath tall pines and breathe cool highland air.</p>
              </div>
            </div>
            <div className="about-highlight">
              <span className="about-highlight-mark tabular-nums">02</span>
              <div>
                <h3>Make time for people</h3>
                <p>Options from solo tents to 20-guest family packages.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
