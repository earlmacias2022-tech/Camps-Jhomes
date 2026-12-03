import { dayTourOptions } from '../data/dayTourOptions';
import '../styles/day-tour.css';

function DayTourSection() {
  return (
    <section className="day-tour-section" id="day-tour">
      <div className="day-tour-container">
        <div className="day-tour-intro">
          <span className="day-tour-eyebrow">VISIT FOR THE DAY</span>
          <h2>A little escape, even for a day.</h2>
          <p>
            Not planning an overnight stay? You can still visit Camp J Homes,
            enjoy the surroundings, and make time for a refreshing break.
          </p>
          <div className="day-tour-photo">
            <img
              src="/herobg.jpg"
              alt="Outdoor scenery at Camp J Homes"
              loading="lazy"
            />
            <span>Enjoy the peace of Malaybalay</span>
          </div>
        </div>

        <div className="day-tour-options">
          {dayTourOptions.map((option, index) => (
            <article className="day-tour-card" key={option.id}>
              <span className="day-tour-card-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="day-tour-card-content">
                <h3>{option.name}</h3>
                <p>{option.description}</p>
                <span className="day-tour-duration">{option.duration}</span>
              </div>
              <div className="day-tour-price">
                <span>Rate</span>
                <strong>₱{option.price.toLocaleString('en-PH')}</strong>
              </div>
              <p className="day-tour-note">{option.note}</p>
            </article>
          ))}

          <div className="day-tour-booking-note">
            <span>PLANNING A VISIT?</span>
            <p>For bookings and inquiries, send a message to Camp J Homes on Facebook.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DayTourSection;
