import { useState } from 'react';
import { ArrowRightIcon } from './Icons';
import '../styles/contact.css';

function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  // Frontend preview until backend or messaging integration is connected.
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-intro">
          <p className="contact-eyebrow">Contact</p>
          <h2>
            Plan your next <span>nature escape</span>
          </h2>
          <p className="contact-description">
            Have a question about availability, group rates, or day tours? Send
            a message below or reach out through our social pages.
          </p>

          <div className="contact-location">
            <span className="contact-detail-label">Visit us</span>
            <p>Malaybalay City, Bukidnon, Philippines</p>
          </div>

          <div className="contact-map">
            <iframe
              title="Camp J Homes location on Google Maps"
              src="https://www.google.com/maps?q=8.15831,125.17925&z=16&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              className="contact-map-link"
              href="https://www.google.com/maps/place//@8.1576356,125.1780484,868m/data=!3m1!1e3!4m6!1m5!3m4!2zOMKwMDknMjkuOSJOIDEyNcKwMTAnNDUuMyJF!8m2!3d8.15831!4d125.17925?entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps <ArrowRightIcon size={15} />
            </a>
          </div>

          <div className="contact-socials">
            <a href="https://www.facebook.com/profile.php?id=61573145832016" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href="https://www.instagram.com/campjhomes" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="tel:+639338228939">0933 822 8939</a>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <span>Inquiry form</span>
            <h3>Send an inquiry</h3>
            <p>Share your visit details and how we can help.</p>
          </div>

          {submitted ? (
            <div className="contact-demo-notice" role="status">
              <strong>Inquiry preview received</strong>
              <p>
                This form is currently a preview and is not connected to message
                delivery yet. Contact Camp J Homes through Facebook Messenger to
                confirm bookings.
              </p>
              <button
                type="button"
                className="contact-reset"
                onClick={() => setSubmitted(false)}
              >
                <ArrowRightIcon size={16} />
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <label>
                  Your name
                  <input
                    type="text"
                    name="name"
                    placeholder="Full name"
                    required
                  />
                </label>
                <label>
                  Email address
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>
              <label>
                What is this about?
                <select name="subject" defaultValue="" required>
                  <option value="" disabled>
                    Select an inquiry type
                  </option>
                  <option value="accommodation">Accommodation</option>
                  <option value="family-package">Family package</option>
                  <option value="day-tour">Day tour</option>
                  <option value="general">General question</option>
                </select>
              </label>
              <label>
                Your message
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Preferred dates, group size, or questions"
                  required
                />
              </label>
              <button className="contact-submit" type="submit">
                Submit inquiry
                <ArrowRightIcon size={16} />
              </button>
              <p className="contact-form-note">
                Preview form only — message delivery will be added when the
                backend is connected.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
