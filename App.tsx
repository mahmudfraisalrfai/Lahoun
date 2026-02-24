
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FlightsPage from './pages/FlightsPage';
import ESimPage from './pages/ESimPage';
import HotelResultsPage from './pages/HotelResultsPage';
import FlightResultsPage from './pages/FlightResultsPage';
import ESimResultsPage from './pages/ESimResultsPage';

const App: React.FC = () => {
  useEffect(() => {
    // Global scroll behavior or other effects
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/flights" element={<FlightsPage />} />
            <Route path="/esim" element={<ESimPage />} />
            <Route path="/hotels/results" element={<HotelResultsPage />} />
            <Route path="/flights/results" element={<FlightResultsPage />} />
            <Route path="/esim/results" element={<ESimResultsPage />} />
            {/* Fallback to home for other routes */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
