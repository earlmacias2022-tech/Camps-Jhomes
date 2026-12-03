import { BrowserRouter, Routes, Route } from 'react-router-dom';
import '../src/styles/App.css'; 
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
    <Home />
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