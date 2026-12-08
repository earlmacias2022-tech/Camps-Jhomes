import { ArrowRightIcon, MapPinIcon } from "./Icons";
import "../styles/homepage.css";

const stayHighlights = [
  {
    href: "#accommodations",
    title: "Tent camping",
    rate: "₱300 base rate",
    detail: "Bring your own tent · + ₱50 per person",
  },
  {
    href: "#accommodations",
    title: "Private stays & family packages",
    rate: "₱800 – ₱4,500",
    detail: "House, A-frame cabin, and 12–20 guest group packages",
  },
  {
    href: "#day-tour",
    title: "Daytime visits",
    rate: "₱50 – ₱100",
    detail: "Whole-day pine grounds access or 30-minute photo visits",
  },
];

function HeroSection() {
  return (
    <section className="hero-content" aria-labelledby="hero-heading" id="hero">
      <div className="hero-body">
        <p className="hero-location">
          <MapPinIcon size={15} />
          <span>Malaybalay City, Bukidnon</span>
        </p>

        <h1 className="hero-title" id="hero-heading">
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
      </div>

      <div className="hero-rail" aria-label="Quick rate overview">
        {stayHighlights.map((item) => (
          <a key={item.title} href={item.href} className="hero-rail-item">
            <div className="hero-rail-top">
              <span className="hero-rail-title">{item.title}</span>
              <strong className="hero-rail-rate tabular-nums">
                {item.rate}
              </strong>
            </div>
            <p className="hero-rail-detail">{item.detail}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default HeroSection;
