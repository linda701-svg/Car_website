import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Features from './components/Features';
import Fleet from './components/Fleet';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AboutPage from './pages/AboutPage';
import CarListPage from './pages/CarListPage';
import ContactPage from './pages/ContactPage';

import AdminDashboard from './pages/AdminDashboard';
import BookNowPage from './pages/BookNowPage';
import LoginPage from './pages/LoginPage';
import BookedDetailPage from './pages/BookedDetailPage';

const HomePage = ({ onRentClick }) => (
  <>
    <Hero />
    <Brands />
    <Features />
    <Fleet onRentClick={onRentClick} />
    <WhyUs />
    <Testimonials />
  </>
);

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCar, setSelectedCar] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('adminToken'));

  const handleBooking = (car) => {
    setSelectedCar(car);
    setCurrentPage('booknow');
  };

  const handleLoginSuccess = (token) => {
    setIsAuthenticated(true);
    setCurrentPage('admin');
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    setCurrentPage('home');
  };

  // Protected route logic
  const navigateToAdmin = () => {
    if (isAuthenticated) {
      setCurrentPage('admin');
    } else {
      setCurrentPage('login');
    }
  };

  return (
    <div className="App">
      {!(currentPage === 'admin' || currentPage === 'login') && (
        <Navbar setPage={(p) => p === 'admin' ? navigateToAdmin() : setCurrentPage(p)} currentPage={currentPage} />
      )}
      
      {currentPage === 'home' && <HomePage onRentClick={handleBooking} />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'carlist' && <CarListPage onRentClick={handleBooking} />}
      {currentPage === 'contact' && <ContactPage />}
      {currentPage === 'booknow' && <BookNowPage car={selectedCar} setPage={setCurrentPage} />}
      {currentPage === 'bookeddetails' && <BookedDetailPage />}
      
      {currentPage === 'login' && <LoginPage onLoginSuccess={handleLoginSuccess} setPage={setCurrentPage} />}
      {currentPage === 'admin' && isAuthenticated ? (
          <AdminDashboard setPage={setCurrentPage} onLogout={handleLogout} />
      ) : currentPage === 'admin' ? (
          <LoginPage onLoginSuccess={handleLoginSuccess} setPage={setCurrentPage} />
      ) : null}
      
      {!(currentPage === 'admin' || currentPage === 'login') && (
        <Footer setPage={(p) => p === 'admin' ? navigateToAdmin() : setCurrentPage(p)} />
      )}
    </div>
  );
}

export default App;
