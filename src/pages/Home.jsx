import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import '../styles/homepage.css'
import AccomodationSection from '../components/AccomodationSection';

function Home() {
  return (
    <main >
      <div className="hero">
      <Navbar />
      <HeroSection />
      </div> 
      <AccomodationSection /> 
    </main>
  );
}

export default Home;
