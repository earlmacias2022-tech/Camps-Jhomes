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
  return (
    <main>
      <div className="hero" id="home">
        <Navbar />
        <HeroSection />
      </div>
      <AboutSection />
      <AccomodationSection />
      <DayTourSection />
      <GallerySection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

export default Home;
