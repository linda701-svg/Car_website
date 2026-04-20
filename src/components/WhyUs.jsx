import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyUs = () => {
  const points = [
    'WIDE CAR SELECTION',
    '24/7 CUSTOMER SUPPORT',
    'FLEXIBLE PICKUP OPTIONS',
    'AFFORDABLE PRICING'
  ];

  return (
    <section className="section-padding bg-black overflow-hidden">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="position-relative"
            >
              <div className="rounded-4 overflow-hidden shadow-2xl" style={{ maxHeight: '600px' }}>
                <img 
                  src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-12.jpg" 
                  alt="Red Car Performance" 
                  className="img-fluid w-100 object-fit-cover"
                  style={{ minHeight: '500px' }}
                />
              </div>
            </motion.div>
          </div>
          <div className="col-lg-6 ps-lg-5">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="d-flex align-items-center mb-3">
                <span className="text-primary fw-bold me-2 h5 mb-0">///</span>
                <span className="text-uppercase fw-bold text-white small ls-2 anta-font">Why Tripcar Works</span>
              </div>
              <h2 className="display-3 fw-bold mb-4 text-white tracking-tight">
                BUILT FOR SIMPLE,<br />
                SMART TRAVEL
              </h2>
              <p className="text-gray mb-5 fs-5 pe-lg-4 lh-base opacity-75">
                Volutpat ac vitae lectus eget sollicitudin massa. Habitant sagittis orci eu maecenas sit at at tempor sed. Massa congue odio risus nunc mi fermentum in.
              </p>
              
              <ul className="list-unstyled mb-5">
                {points.map((p, i) => (
                  <li className="d-flex align-items-center mb-3" key={i}>
                    <div className="text-warning me-3">
                      <Check size={20} strokeWidth={3} />
                    </div>
                    <span className="fw-bold text-white small ls-1 anta-font opacity-90">{p}</span>
                  </li>
                ))}
              </ul>
              
              <div className="d-flex flex-wrap gap-3">
                <button className="btn btn-premium px-4 py-3 rounded-1">EXPLORE OUR SERVICES</button>
                <button className="btn btn-outline-secondary border-secondary border-opacity-50 text-white px-4 py-3 rounded-1 fw-bold small ls-1 bg-dark bg-opacity-25">BOOK YOUR CAR</button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
