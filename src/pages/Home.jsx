import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import '../styles/App.css'

function Home() {
  return (
    <main >
      <div className="hero">
      <Navbar />
      <HeroSection />
      </div>  
      <Accommodations />
    </main>
  );
}

export default Home;
