import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import AccomodationSection from '../components/AccomodationSection';
import DayTourSection from '../components/DayTourSection';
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
    </main>
  );
}

export default Home;
