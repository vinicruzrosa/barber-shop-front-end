import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import LandingPage from './features/landing/LandingPage';
import BookingPage from './features/booking/BookingPage';
import Footer from './components/layout/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/book" element={<BookingPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;