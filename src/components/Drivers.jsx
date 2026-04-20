import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const drivers = [
  {
    name: 'ALEKSEI ORLOV',
    role: 'SENIOR CHAUFFEUR',
    location: 'MOSCOW',
    img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-28.jpg'
  },
  {
    name: 'JUAN MORALES',
    role: 'AIRPORT TRANSFER SPECIALIST',
    location: 'MEXICO CITY',
    img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-30.jpg'
  },
  {
    name: 'ZAINAB AL-FAYED',
    role: 'EXECUTIVE DRIVER',
    location: 'DUBAI',
    img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-29.jpg'
  }
];

const Drivers = () => {
  return (
    <section className="section-padding bg-black">
      <div className="container">
        {/* Header Row */}
        <div className="row align-items-end mb-5">
          <div className="col-lg-7">
            <div className="d-flex align-items-center mb-3">
              <span className="text-primary fw-bold me-2 h5 mb-0">///</span>
              <span className="text-uppercase fw-bold text-white small ls-2 anta-font">Trusted By Riders</span>
            </div>
            <h2 className="display-3 fw-bold text-white tracking-tight anta-font text-uppercase">
              Skilled Drivers <br />
              Behind Every Trip
            </h2>
          </div>
          <div className="col-lg-5 text-lg-end">
            <p className="text-gray mb-0 fs-5 opacity-75 pe-lg-4 lh-base" style={{ maxWidth: '450px', marginLeft: 'auto' }}>
              Volutpat ac vitae lectus eget sollicitudin massa. Habitant sagittis orci eu maecenas sit at at tempor sed. Massa congue odio risus nunc mi fermentum in.
            </p>
          </div>
        </div>

        {/* Drivers Grid */}
        <div className="row g-4">
          {drivers.map((driver, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="driver-card h-100"
              >
                {/* Image Container with Location Tag */}
                <div className="position-relative overflow-hidden rounded-3 mb-4">
                  <img src={driver.img} alt={driver.name} className="img-fluid w-100 transition-transform duration-500 hover-scale-110" />
                  <div className="position-absolute top-0 start-0 p-3">
                    <span className="badge bg-black bg-opacity-50 text-white rounded-pill px-3 py-2 border border-secondary border-opacity-25 anta-font small">
                      {driver.location}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="ps-1">
                  <div className="text-gray small fw-bold mb-2 anta-font ls-1 opacity-75">{driver.role}</div>
                  <h3 className="text-white fw-bold h2 anta-font mb-4 tracking-tighter">{driver.name}</h3>
                  
                  {/* Social Icons */}
                  <div className="d-flex gap-2">
                    {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                      <button key={i} className="btn bg-primary text-white p-0 rounded-circle d-flex align-items-center justify-content-center hover-scale-110 transition-transform" style={{ width: '32px', height: '32px' }}>
                        <Icon size={14} fill="currentColor" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Drivers;
