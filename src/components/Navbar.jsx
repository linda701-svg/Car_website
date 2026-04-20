import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = ({ setPage, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Added transition to base style for hover effects
  const navItemStyle = (isActive) => ({
    color: isActive ? 'var(--primary-color)' : 'white',
    fontSize: '14px',
    fontWeight: '700',
    fontStyle: 'italic',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    border: 'none',
    background: 'transparent',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    transition: 'color 0.3s ease'
  });

  const handleNavClick = (page) => {
    setPage(page);
    setIsOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black sticky-top border-bottom border-secondary border-opacity-10 py-3 tomorrow-font">
      <div className="container d-flex justify-content-between align-items-center">
        {/* Logo */}
        <a className="navbar-brand d-flex align-items-center m-0" href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
          <div className="bg-primary rounded-3 p-1 me-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
              <path d="M12 12l-8.66 5" />
              <path d="M12 12l8.66 5" />
              <path d="M12 2v10" />
            </svg>
          </div>
          <span className="fw-bold fs-3 ls-1 text-white tracking-tighter">TRIPCAR</span>
        </a>

        {/* Desktop Menu */}
        <div className="d-none d-lg-flex align-items-center flex-grow-1 justify-content-between px-4">
          <ul className="navbar-nav mx-auto gap-lg-4 flex-row">
            <li className="nav-item">
              <button 
                style={navItemStyle(currentPage === 'home')} 
                onClick={() => handleNavClick('home')}
                onMouseOver={(e) => { e.target.style.color = 'var(--primary-color)' }}
                onMouseOut={(e) => { e.target.style.color = currentPage === 'home' ? 'var(--primary-color)' : 'white' }}
              >Home</button>
            </li>
            <li className="nav-item">
              <button 
                style={navItemStyle(currentPage === 'about')} 
                onClick={() => handleNavClick('about')}
                onMouseOver={(e) => { e.target.style.color = 'var(--primary-color)' }}
                onMouseOut={(e) => { e.target.style.color = currentPage === 'about' ? 'var(--primary-color)' : 'white' }}
              >About Us</button>
            </li>
            <li className="nav-item">
              <button 
                style={navItemStyle(currentPage === 'carlist')} 
                onClick={() => handleNavClick('carlist')}
                onMouseOver={(e) => { e.target.style.color = 'var(--primary-color)' }}
                onMouseOut={(e) => { e.target.style.color = currentPage === 'carlist' ? 'var(--primary-color)' : 'white' }}
              >Car Lists</button>
            </li>
            <li className="nav-item">
              <button 
                style={navItemStyle(currentPage === 'contact')} 
                onClick={() => handleNavClick('contact')}
                onMouseOver={(e) => { e.target.style.color = 'var(--primary-color)' }}
                onMouseOut={(e) => { e.target.style.color = currentPage === 'contact' ? 'var(--primary-color)' : 'white' }}
              >Contact Us</button>
            </li>
          </ul>

          <div className="d-flex align-items-center">
            <button 
              className="btn btn-white px-4 py-2 rounded-2 fw-bold text-uppercase ls-1 transition-transform" 
              style={{ fontSize: '14px', backgroundColor: 'white', color: '#000' }} 
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} 
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              onClick={() => handleNavClick('bookeddetails')}
            >
              BOOK NOW
            </button>
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          className="btn d-lg-none border-0 p-1 shadow-none text-white d-flex align-items-center justify-content-center" 
          onClick={() => setIsOpen(!isOpen)}
          style={{ width: '44px', height: '44px', transition: 'color 0.3s' }}
          onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'}
          onMouseOut={(e) => e.currentTarget.style.color = 'white'}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Modern Animated Mobile Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="position-absolute top-100 start-0 w-100 bg-black border-top border-secondary border-opacity-10 d-lg-none overflow-hidden"
            style={{ zIndex: 999, backgroundColor: '#000000' }}
          >
            <div className="container py-5 d-flex flex-column align-items-center gap-4">
              <motion.button 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                style={{ ...navItemStyle(currentPage === 'home'), fontSize: '24px' }} 
                onClick={() => handleNavClick('home')}
              >
                Home
              </motion.button>
              <motion.button 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                style={{ ...navItemStyle(currentPage === 'about'), fontSize: '24px' }} 
                onClick={() => handleNavClick('about')}
              >
                About Us
              </motion.button>
              <motion.button 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                style={{ ...navItemStyle(currentPage === 'carlist'), fontSize: '24px' }} 
                onClick={() => handleNavClick('carlist')}
              >
                Car Lists
              </motion.button>
              <motion.button 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                style={{ ...navItemStyle(currentPage === 'contact'), fontSize: '24px' }} 
                onClick={() => handleNavClick('contact')}
              >
                Contact Us
              </motion.button>
              
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="mt-5 w-100 px-4">
                <button 
                  className="btn btn-premium w-100 py-3 rounded-2 fw-bold text-uppercase ls-1"
                  onClick={() => handleNavClick('bookeddetails')}
                >
                  Booked Status
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
