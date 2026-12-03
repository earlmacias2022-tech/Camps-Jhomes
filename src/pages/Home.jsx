import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import '../styles/homepage.css';
import AccomodationSection from '../components/AccomodationSection';

function Home() {
  return (
    <main>
      <div className="hero" id="home">
        <Navbar />
        <HeroSection />
      </div>
      <AboutSection />
      <AccomodationSection />
    </main>
  );
}

export default Home;
