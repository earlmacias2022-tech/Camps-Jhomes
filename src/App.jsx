import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'; 
import Home from './pages/Home';
import Accommodations from './pages/Accommodations';
import About from './pages/About';
import Navbar from './components/Navbar';
import AccommodationDetails from './pages/AccommodationDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/accommodations" element={<Accommodations />} />
        <Route path="/about" element={<About />} />
        <Route path="/accommodations/:id" element={<AccommodationDetails />}/>       
      </Routes>
    </BrowserRouter>
  );  
}

export default App;