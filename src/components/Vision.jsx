import React from 'react';
import { motion } from 'framer-motion';

const Vision = () => {
  return (
    <section className="section-padding bg-black border-top border-secondary border-opacity-10">
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="d-flex align-items-center justify-content-center mb-3">
                <img src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Line.png" alt="line" width="40" className="me-3" />
                <span className="text-uppercase fw-bold text-primary">Our Vision Forward</span>
                <img src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Line.png" alt="line" width="40" className="ms-3" />
              </div>
              <h2 className="display-5 fw-bold mb-5 italic">
                "To become the most trusted car rental solution that empowers people to move freely, comfortably, and confidently across cities."
              </h2>
              <div className="d-flex flex-column align-items-center">
                <img 
                  src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-17-6.jpg" 
                  alt="CEO" 
                  className="rounded-circle mb-3 border border-3 border-primary" 
                  width="100"
                />
                <h4 className="fw-bold mb-1">Rafael Dwinara</h4>
                <p className="text-primary small text-uppercase fw-bold">Chief Executive Officer</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
