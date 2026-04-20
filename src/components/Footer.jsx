import React, { useState, useEffect } from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API_BASE_URL from '../apiConfig';

const Footer = ({ setPage }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      const res = await fetch(`${API_BASE_URL}/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok) {
        setMsg('Subscribed successfully!');
        setEmail('');
      } else {
        setMsg(data.error || 'Subscription failed');
      }
    } catch (err) {
      setMsg('Server connecting failed.');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="section-padding bg-black border-top border-secondary border-opacity-10 text-white position-relative">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <div className="navbar-brand d-flex align-items-center mb-4 text-white">
              <div className="bg-primary rounded-3 p-1 me-2 d-flex align-items-center justify-content-center cursor-pointer" style={{ width: '40px', height: '40px' }} onClick={() => setPage && setPage('home')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                  <path d="M12 12l-8.66 5" />
                  <path d="M12 12l8.66 5" />
                  <path d="M12 2v10" />
                </svg>
              </div>
              <span className="fw-bold fs-3 ls-1 tracking-tighter tomorrow-font">TRIPCAR</span>
            </div>
            <p className="text-gray mb-4 opacity-75 pe-lg-5 anta-font">
              Tripcar makes car rental easy with a wide range of well-maintained vehicles ready for any journey. Book in minutes and drive stress-free.
            </p>
            <div className="d-flex gap-2">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <button key={i} className="btn bg-darker border border-secondary border-opacity-25 text-white p-0 rounded-circle d-flex align-items-center justify-content-center transition-transform" style={{ width: '40px', height: '40px' }} onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.borderColor = ''}>
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
          
          <div className="col-lg-2 col-md-4">
            <h5 className="fw-bold mb-4 tomorrow-font text-uppercase ls-1">Quick Links</h5>
            <ul className="list-unstyled text-gray small ls-1 d-grid gap-3 opacity-75 anta-font pointer-events-auto">
              <li style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''} onClick={() => { setPage && setPage('home'); window.scrollTo(0,0); }}>Home</li>
              <li style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''} onClick={() => { setPage && setPage('carlist'); window.scrollTo(0,0); }}>Car Lists</li>
              <li style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''} onClick={() => { setPage && setPage('about'); window.scrollTo(0,0); }}>About Us</li>
              <li style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''} onClick={() => { setPage && setPage('contact'); window.scrollTo(0,0); }}>Contact Us</li>
            </ul>
          </div>
          
          <div className="col-lg-2 col-md-4">
            <h5 className="fw-bold mb-4 tomorrow-font text-uppercase ls-1">Services</h5>
            <ul className="list-unstyled text-gray small ls-1 d-grid gap-3 opacity-75 anta-font">
              <li style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''}>Long-Term Rental</li>
              <li style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''} onClick={() => setPage && setPage('carlist')}>Car Rental</li>
              <li style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''}>Chauffeur Service</li>
              <li style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''}>Airport Pickup</li>
              <li style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''}>Fleet Management</li>
            </ul>
          </div>
          
          <div className="col-lg-4 col-md-4">
            <h5 className="fw-bold mb-4 tomorrow-font text-uppercase ls-1">Newsletter</h5>
            <p className="text-gray mb-3 small opacity-75 anta-font">Subscribe to our newsletter for the latest updates.</p>
            <form onSubmit={handleSubscribe} className="input-group mb-1">
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="form-control bg-darker border-secondary border-opacity-25 text-white shadow-none rounded-start-2 p-3 anta-font" placeholder="Enter your email" />
              <button type="submit" className="btn rounded-end-2 px-4 shadow-none text-white transition-all" style={{ backgroundColor: 'var(--primary-color)' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#ff1f2d'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color)'}>
                <Mail size={18} />
              </button>
            </form>
            {msg && <div className="small mb-3 mt-2 fw-bold" style={{color: msg.includes('success') ? '#4caf50' : '#ff1f27'}}>{msg}</div>}
          </div>
        </div>
        
          <div className="border-top border-secondary border-opacity-10 mt-5 pt-4 d-flex flex-wrap justify-content-between text-gray small opacity-50 ls-1 anta-font">
          <div>Copyright © 2026 Tripcar. All Rights Reserved.</div>
          <div className="d-flex gap-4 mt-3 mt-md-0">
            <span style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''} onClick={() => setPage && setPage('admin')}>Admin Panel</span>
            <span style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''}>Term of use</span>
            <span style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''}>Privacy Policy</span>
            <span style={{ cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.currentTarget.style.color = ''}>Cookie Policy</span>
          </div>
        </div>
      </div>

      {/* Floating Scroll to Top Action Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            className="position-fixed d-flex align-items-center justify-content-center shadow-lg rounded-2"
            style={{ 
              bottom: '30px', 
              right: '30px', 
              width: '50px', 
              height: '50px', 
              zIndex: 1000, 
              backgroundColor: 'var(--primary-color)', 
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#ff1f2d'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color)'}
          >
            <ArrowUp size={24} strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
