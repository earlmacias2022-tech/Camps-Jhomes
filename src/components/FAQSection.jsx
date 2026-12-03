import { useState } from 'react';
import '../styles/faq.css';

// Keep the questions and answers together so they are easy to update later.
const faqItems = [
  {
    question: 'How can I book a stay at Camp J Homes?',
    answer: 'For now, booking inquiries are handled through Camp J Homes on Facebook Messenger. Send a message to ask about your preferred date, group size, and available accommodation.',
  },
  {
    question: 'What accommodation options are available?',
    answer: 'Current options include bringing your own tent, a cabin, a house, and family packages. The cabin is listed for 4–6 guests, while the house is listed for 2–3 guests.',
  },
  {
    question: 'How much does it cost to bring my own tent?',
    answer: 'The listed base rate is ₱300, with an additional ₱50 per person. Please confirm the total with Camp J Homes when making your inquiry.',
  },
  {
    question: 'Do you offer day tours?',
    answer: 'Yes. The listed day-tour rate is ₱100 for a whole-day visit.',
  },
  {
    question: 'How much is the picture-only visit?',
    answer: 'The listed picture-only rate is ₱50 for a 30-minute visit.',
  },
  {
    question: 'Where is Camp J Homes located?',
    answer: 'Camp J Homes is located in Malaybalay City, Bukidnon, Philippines. Contact the team through Facebook Messenger if you need directions or more details before visiting.',
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  function toggleQuestion(index) {
    // Clicking the currently open question closes it; otherwise open the new one.
    setOpenIndex((currentIndex) => currentIndex === index ? null : index);
  }

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <div className="faq-heading">
          <p className="faq-eyebrow">GOOD TO KNOW</p>
          <h2>Frequently asked<br /><span>questions.</span></h2>
          <p>Here are a few helpful details to make planning your visit easier.</p>
          <a href="#contact" className="faq-contact-link">
            Still have a question? Contact us <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.question}>
                <h3>
                  <button
                    className="faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleQuestion(index)}
                  >
                    <span className="faq-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="faq-question-text">{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                </h3>
                <div className="faq-answer" id={answerId} hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
