import campCabinDay from '../assets/images/906875391_122195481320771527_3201868907713223376_n.jpg';
import { dayTourOptions } from '../data/dayTourOptions';
import { ArrowRightIcon, ClockIcon } from './Icons';
import '../styles/day-tour.css';

function DayTourSection({ onInquire }) {
  function handleOptionInquire(option) {
    if (!onInquire) return;

    onInquire({
      subject: 'day-tour',
      label: `${option.name} (${option.duration})`,
      message: `Hi Camp J Homes, I would like to inquire about ${option.name} (₱${option.price.toLocaleString('en-PH')} · ${option.duration}).`,
    });
  }

  return (
    <section
      className="day-tour-section"
      id="day-tour"
      aria-labelledby="day-tour-heading"
    >
      <div className="day-tour-container">
        <div className="day-tour-intro">
          <h2 id="day-tour-heading">A little escape, even for a day</h2>
          <p>
            Not planning an overnight stay? You can still visit Camp J Homes,
            walk the pine grounds, and take a quiet break for a few hours.
          </p>

          <figure className="day-tour-photo">
            <img
              src={campCabinDay}
              alt="Timber and nipa A-frame cabin beneath tall pine trees during daytime at Camp J Homes"
              loading="lazy"
            />
            <figcaption>Daytime pine clearing in Malaybalay City</figcaption>
          </figure>
        </div>

        <div className="day-tour-panel">
          <div className="day-tour-ledger">
            {dayTourOptions.map((option) => (
              <article className="day-tour-row" key={option.id}>
                <div className="day-tour-row-main">
                  <div className="day-tour-row-header">
                    <h3>{option.name}</h3>
                    <span className="day-tour-duration">
                      <ClockIcon size={14} />
                      <span>{option.duration}</span>
                    </span>
                  </div>
                  <p className="day-tour-row-desc">{option.description}</p>
                  <p className="day-tour-row-note">{option.note}</p>
                </div>

                <div className="day-tour-row-side">
                  <div className="day-tour-price">
                    <span>Rate</span>
                    <strong className="tabular-nums">
                      ₱{option.price.toLocaleString('en-PH')}
                    </strong>
                  </div>

                  {onInquire && (
                    <button
                      type="button"
                      className="day-tour-row-action"
                      onClick={() => handleOptionInquire(option)}
                    >
                      <span>Inquire</span>
                      <ArrowRightIcon size={15} />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="day-tour-booking-strip">
            <div>
              <strong>Planning a daytime visit</strong>
              <p>
                Send a message to Camp J Homes on Facebook or submit an inquiry
                below before heading over.
              </p>
            </div>
            <a href="#contact" className="day-tour-booking-link">
              <span>Send an inquiry</span>
              <ArrowRightIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DayTourSection;
