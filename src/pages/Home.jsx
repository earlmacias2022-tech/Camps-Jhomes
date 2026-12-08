import { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import AccomodationSection from '../components/AccomodationSection';
import DayTourSection from '../components/DayTourSection';
import GallerySection from '../components/GallerySection';
import FAQSection from '../components/FAQSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import '../styles/homepage.css';

function Home() {
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  function handleSelectInquiry(inquiry) {
    setSelectedInquiry({
      ...inquiry,
      requestedAt: Date.now(),
    });

    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="home-page">
      <Navbar />
      <main>
        <div className="hero" id="home">
          <HeroSection />
        </div>
        <AboutSection />
        <AccomodationSection onInquire={handleSelectInquiry} />
        <DayTourSection onInquire={handleSelectInquiry} />
        <GallerySection />
        <FAQSection />
        <ContactSection
          key={selectedInquiry?.requestedAt ?? 'default'}
          selectedInquiry={selectedInquiry}
        />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
