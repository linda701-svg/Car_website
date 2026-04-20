import React from 'react';
import { motion } from 'framer-motion';

const ContactHero = () => {
  return (
    <section className="position-relative py-5 bg-black border-bottom border-secondary border-opacity-10 overflow-hidden" style={{ minHeight: '300px', display: 'flex', alignItems: 'center' }}>
      <div className="position-absolute top-0 start-0 w-100 h-100 z-0">
        <div className="h-100 w-100" style={{ 
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-2.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}></div>
      </div>
      
      <div className="container position-relative z-1">
        <div className="row justify-content-center text-center">
          <div className="col-lg-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="d-flex align-items-center justify-content-center mb-2">
                <span className="text-primary fw-bold me-2">///</span>
                <span className="text-uppercase small fw-bold text-gray ls-2 anta-font">Get In Touch</span>
              </div>
              <h1 className="display-3 fw-bold mb-0 tomorrow-font text-white">CONTACT US</h1>
              <nav aria-label="breadcrumb" className="mt-4 d-flex justify-content-center">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="#" className="text-primary text-decoration-none small fw-bold">HOME</a></li>
                  <li className="breadcrumb-item active text-gray small fw-bold" aria-current="page">CONTACT US</li>
                </ol>
              </nav>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
