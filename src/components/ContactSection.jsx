import { useState } from 'react';
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
} from './Icons';
import '../styles/contact.css';

function ContactSection({ selectedInquiry }) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(selectedInquiry?.subject || '');
  const [message, setMessage] = useState(selectedInquiry?.message || '');

  // Frontend preview until backend or messaging integration is connected.
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setSubmitted(false);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  }

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-container">
        <div className="contact-intro">
          <h2 id="contact-heading">
            Plan your next <span>nature escape</span>
          </h2>
          <p className="contact-description">
            Have a question about availability, group rates, or day tours? Send
            a message below or reach out through our official channels.
          </p>

          <div className="contact-location">
            <MapPinIcon size={16} />
            <div>
              <span className="contact-detail-label">Location</span>
              <p>Malaybalay City, Bukidnon, Philippines</p>
            </div>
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
              <span>Open in Google Maps</span>
              <ArrowRightIcon size={15} />
            </a>
          </div>

          <div className="contact-channels" aria-label="Direct contact channels">
            <a
              href="https://www.facebook.com/profile.php?id=61573145832016"
              target="_blank"
              rel="noreferrer"
              className="contact-channel"
            >
              <MessageCircleIcon size={16} />
              <span>Facebook</span>
              <ExternalLinkIcon size={14} />
            </a>
            <a
              href="https://www.instagram.com/campjhomes"
              target="_blank"
              rel="noreferrer"
              className="contact-channel"
            >
              <span>Instagram</span>
              <ExternalLinkIcon size={14} />
            </a>
            <a href="tel:+639338228939" className="contact-channel tabular-nums">
              <PhoneIcon size={15} />
              <span>0933 822 8939</span>
            </a>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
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
                onClick={handleReset}
              >
                <span>Send another message</span>
                <ArrowRightIcon size={16} />
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <label>
                  <span>Your name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </label>
                <label>
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </label>
              </div>
              <label>
                <span>What is this about?</span>
                <select
                  name="subject"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  required
                >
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
                <span>Your message</span>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Preferred dates, group size, or questions"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                />
              </label>
              <button className="contact-submit" type="submit">
                <span>Submit inquiry</span>
                <ArrowRightIcon size={16} />
              </button>
              <p className="contact-form-note">
                Preview form only — message delivery will be added when the
                backend is connected. For active reservations, message Camp J
                Homes on Facebook Messenger.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
