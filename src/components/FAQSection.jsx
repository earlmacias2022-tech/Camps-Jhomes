import { useState } from 'react';
import { ArrowRightIcon, ChevronDownIcon } from './Icons';
import '../styles/faq.css';

// Keep the questions and answers together so they are easy to update later.
const faqItems = [
  {
    question: 'How can I book a stay at Camp J Homes?',
    answer:
      'Booking inquiries are currently handled through Camp J Homes on Facebook Messenger. Send a message with your preferred date, group size, and accommodation choice.',
  },
  {
    question: 'What accommodation options are available?',
    answer:
      'Options include bringing your own tent, a private house for 2–3 guests, a cabin for 4–6 guests, and family packages for groups of 12 or 20 guests.',
  },
  {
    question: 'How much does it cost to bring my own tent?',
    answer:
      'The base rate is ₱300, with an additional ₱50 per person. Confirm your headcount when inquiring.',
  },
  {
    question: 'Do you offer day tours?',
    answer:
      'Yes. The whole-day tour rate is ₱100 per guest.',
  },
  {
    question: 'How much is the picture-only visit?',
    answer:
      'The picture-only rate is ₱50 for a 30-minute visit.',
  },
  {
    question: 'Where is Camp J Homes located?',
    answer:
      'Camp J Homes is in Malaybalay City, Bukidnon, Philippines. Message the team on Facebook Messenger for directions before your visit.',
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  function toggleQuestion(index) {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index));
  }

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <div className="faq-heading">
          <p className="faq-eyebrow">Good to know</p>
          <h2>Frequently asked questions</h2>
          <p>Helpful details for planning your overnight stay or day visit.</p>
          <a href="#contact" className="faq-contact-link">
            Still have a question? Contact us
            <ArrowRightIcon size={16} />
          </a>
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
                key={item.question}
              >
                <h3>
                  <button
                    className="faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleQuestion(index)}
                  >
                    <span className="faq-question-text">{item.question}</span>
                    <span
                      className={`faq-arrow ${isOpen ? 'is-open' : ''}`}
                      aria-hidden="true"
                    >
                      <ChevronDownIcon size={18} />
                    </span>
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
