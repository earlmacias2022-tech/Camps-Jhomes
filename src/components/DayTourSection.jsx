import { dayTourOptions } from '../data/dayTourOptions';
import { ArrowRightIcon, MapPinIcon, MessageCircleIcon } from './Icons';
import '../styles/day-tour.css';

function DayTourSection() {
  return (
    <section className="day-tour-section" id="day-tour">
      <div className="day-tour-container">
        <div className="day-tour-intro">
          <span className="day-tour-eyebrow">Visit for the day</span>
          <h2>A little escape, even for a day</h2>
          <p>
            Not planning an overnight stay? You can still visit Camp J Homes,
            walk the pine grounds, and take a quiet break for a few hours.
          </p>

          <div className="day-tour-photo">
            <img
              src="/herobg.jpg"
              alt="Outdoor scenery at Camp J Homes"
              loading="lazy"
            />
            <span>Enjoy the peace of Malaybalay</span>
          </div>

          <div className="day-tour-facts">
            <div className="day-tour-fact">
              <MapPinIcon size={16} className="day-tour-fact-icon" />
              <div>
                <strong>Location</strong>
                <span>Malaybalay City, Bukidnon</span>
              </div>
            </div>
            <div className="day-tour-fact">
              <MessageCircleIcon size={16} className="day-tour-fact-icon" />
              <div>
                <strong>Bookings</strong>
                <span>Message Camp J Homes on Facebook</span>
              </div>
            </div>
          </div>
        </div>

        <div className="day-tour-options">
          {dayTourOptions.map((option, index) => (
            <article className="day-tour-card" key={option.id}>
              <span className="day-tour-card-number tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="day-tour-card-content">
                <h3>{option.name}</h3>
                <p>{option.description}</p>
                <span className="day-tour-duration">{option.duration}</span>
              </div>
              <div className="day-tour-price">
                <span>Rate</span>
                <strong className="tabular-nums">
                  ₱{option.price.toLocaleString('en-PH')}
                </strong>
              </div>
              <p className="day-tour-note">{option.note}</p>
            </article>
          ))}

          <div className="day-tour-booking-note">
            <div>
              <span>Planning a visit</span>
              <p>
                Send a message to Camp J Homes on Facebook or submit an inquiry
                below before heading over.
              </p>
            </div>
            <a href="#contact" className="day-tour-booking-link">
              Send an inquiry
              <ArrowRightIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DayTourSection;
