import { useState } from 'react';
import '../styles/contact.css';

function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  // This is a frontend demo for now. A backend or form service is needed
  // before visitor messages can actually be delivered to Camp J Homes.
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-intro">
          <p className="contact-eyebrow">LET'S CONNECT</p>
          <h2>Plan your next<br /><span>nature escape.</span></h2>
          <p className="contact-description">
            Have a question about your visit, accommodation, or day tour?
            Send us a message and get ready for a relaxing stay at Camp J Homes.
          </p>

          <div className="contact-detail">
            <span className="contact-detail-label">LOCATION</span>
            <p>Malaybalay City, Bukidnon, Philippines</p>
          </div>
          <div className="contact-detail">
            <span className="contact-detail-label">BOOKING INQUIRIES</span>
            <p>Contact Camp J Homes through Facebook Messenger.</p>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <span>WE'D LOVE TO HEAR FROM YOU</span>
            <h3>Send an inquiry</h3>
            <p>Fill in the details below and tell us how we can help.</p>
          </div>

          {submitted ? (
            <div className="contact-demo-notice" role="status">
              <strong>Thanks for reaching out!</strong>
              <p>This form is currently a preview and is not connected to message delivery yet. Please contact Camp J Homes through Facebook Messenger for booking inquiries.</p>
              <button type="button" onClick={() => setSubmitted(false)}>Send another message</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <label>
                  Your name
                  <input type="text" name="name" placeholder="Enter your name" required />
                </label>
                <label>
                  Email address
                  <input type="email" name="email" placeholder="you@example.com" required />
                </label>
              </div>
              <label>
                What is this about?
                <select name="subject" defaultValue="" required>
                  <option value="" disabled>Select an inquiry</option>
                  <option value="accommodation">Accommodation</option>
                  <option value="day-tour">Day tour</option>
                  <option value="general">General question</option>
                  <option value="feedback">Feedback</option>
                </select>
              </label>
              <label>
                How was your experience? (optional)
                <select name="rating" defaultValue="">
                  <option value="" disabled>Select a rating</option>
                  <option value="excellent">Excellent</option>
                  <option value="good">Good</option>
                  <option value="okay">Okay</option>
                  <option value="needs-improvement">Needs improvement</option>
                </select>
              </label>
              <label>
                Your message
                <textarea name="message" rows="5" placeholder="Write your message here..." required />
              </label>
              <button className="contact-submit" type="submit">
                Submit message <span aria-hidden="true">↗</span>
              </button>
              <p className="contact-form-note">Preview form only — message delivery will be added when the backend is connected.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
