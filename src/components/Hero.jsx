import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="position-relative min-vh-100 d-flex align-items-center bg-black overflow-hidden pt-5">
      {/* Background Graphic (Map/Network) */}
      <div className="position-absolute top-0 start-0 w-100 h-100 opacity-20 z-0">
        <div className="h-100 w-100" style={{ 
          backgroundImage: 'url(https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-3.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}></div>
      </div>

      <div className="container position-relative z-3 text-white py-5 mb-5">
        <div className="row g-0 pt-lg-5">
          <div className="col-lg-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="d-flex align-items-center mb-3">
                <span className="text-primary fw-bold me-2 h4 mb-0">///</span>
                <span className="text-uppercase fw-bold anta-font ls-2 small opacity-75">Drive With Confidence</span>
              </div>
              <h1 className="hero-title display-3 fw-bold mb-4 ls-2 tomorrow-font" style={{ textShadow: '0 0 20px rgba(0,0,0,0.8)' }}>
                RELIABLE <br />
                CARS, ANYTIME <br />
                YOU NEED
              </h1>
              <p className="lead mb-5 text-gray opacity-75 pe-lg-5 anta-font" style={{ maxWidth: '550px' }}>
                Tripcar makes car rental easy with a wide range of well-maintained vehicles ready for any journey. Book in minutes and drive stress-free.
              </p>
              <div>
                <button className="btn btn-premium px-5 py-3 rounded-1">BOOK A CAR</button>
              </div>
            </motion.div>
          </div>
          
          <div className="col-lg-4 text-end d-flex flex-column justify-content-start align-items-end pt-lg-5">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <div className="mb-2">
                <div className="display-2 fw-bold text-white mb-0 tomorrow-font" style={{ lineHeight: '1' }}>
                  50K<span className="text-primary">+</span>
                </div>
                <div className="text-uppercase small fw-bold text-gray ls-2 tomorrow-font">Total Rentals</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Massive Car Image */}
      <div className="position-absolute bottom-0 start-50 translate-middle-x w-100 d-flex justify-content-center z-2 pointer-events-none" style={{ marginBottom: '-18%' }}>
        <motion.img 
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-4.png" 
          alt="Red Sports Car" 
          className="img-fluid"
          style={{ 
            width: '90%',
            maxWidth: '1200px',
            filter: 'drop-shadow(0 20px 50px rgba(230, 30, 42, 0.3))'
          }}
        />
      </div>

    </section>
  );
};

export default Hero;
