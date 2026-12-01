
import Navbar from '../components/Navbar';
import SplitText from '../components/SplitText';

function Home() {
  return (
     <main className="hero">
  <Navbar />

  <div className="hero-content">
   
<SplitText
  text="YOUR NEXT ADVENTURE STARTS HERE."
  tag="h1"
  className="hero-title"
  effect="rise"
  splitType="words"
  delay={100}
  duration={1}
  staggerFrom="start"
  trigger="view"
  hoverEffect="none"
  loop={false}
  mask={false}
  textAlign="left"
/>

  </div>
</main>
  
  );
}

export default Home;