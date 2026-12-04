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
            a message below or reach out on Facebook Messenger.
          </p>

          <div className="contact-location">
            <span className="contact-detail-label">Visit us</span>
            <p>Malaybalay City, Bukidnon, Philippines</p>
          </div>
          <div className="contact-detail">
            <span className="contact-detail-label">Booking inquiries</span>
            <p>Handled directly through Camp J Homes on Facebook Messenger.</p>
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
