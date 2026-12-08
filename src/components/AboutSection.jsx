import campFirepit from '../assets/images/903610443_122194638938771527_7852971238890958690_n.jpg';
import campMeadowLounge from '../assets/images/914357100_122195932910771527_7778948333167321123_n.jpg';
import { MapPinIcon } from './Icons';
import '../styles/about.css';

function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <div className="about-container">
        <div className="about-content">
          <h2 id="about-heading">A quiet place to pause and reconnect</h2>
          <p className="about-description">
            Whether you are pitching a tent for the weekend, spending time with
            family, or stepping out for a day trip with friends, Camp J Homes
            gives you space to enjoy the outdoors at your own pace.
          </p>

          <dl className="about-highlights">
            <div className="about-highlight">
              <dt>Reconnect with nature</dt>
              <dd>Wake up beneath tall pines and breathe cool highland air.</dd>
            </div>
            <div className="about-highlight">
              <dt>Make time for people</dt>
              <dd>Options from solo tents to 20-guest family packages.</dd>
            </div>
          </dl>

          <div className="about-meta">
            <MapPinIcon size={16} />
            <span>Malaybalay City, Bukidnon · Overnight stays &amp; daytime visits</span>
          </div>
        </div>

        <div className="about-diptych">
          <figure className="about-figure about-figure-primary">
            <div className="about-photo-frame">
              <img
                src={campFirepit}
                alt="Stone fire ring glowing beside the string-lit bamboo pavilion beneath tall pine trees"
                loading="lazy"
              />
            </div>
            <figcaption>Evening bonfire beside the bamboo pavilion</figcaption>
          </figure>

          <figure className="about-figure about-figure-secondary">
            <div className="about-photo-frame">
              <img
                src={campMeadowLounge}
                alt="Shaded outdoor picnic lounge on the sunlit grass clearing surrounded by pines"
                loading="lazy"
              />
            </div>
            <figcaption>Sunlit hillside clearing under the pines</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
