import React from 'react';
import { motion } from 'framer-motion';

const brands = [
  'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Buick.png',
  'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/BYD.png',
  'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Cadillac.png',
  'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Caterham.png',
  'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Bugatti.png',
  'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Caparo.png',
  'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Carlsson.png'
];

const Brands = () => {
  return (
    <section className="bg-black py-5 border-top border-bottom border-secondary border-opacity-10">
      <div className="container">
        <div className="row align-items-center justify-content-center text-center mb-4">
          <div className="col-12 d-flex align-items-center justify-content-center gap-3 mb-2">
            <img src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Line.png" alt="line" width="40" />
            <h5 className="mb-0 anta-font text-white opacity-75 ls-1">165+ RENTAL FLEET BRANDS</h5>
            <img src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Line.png" alt="line" width="40" />
          </div>
        </div>
        <div className="row justify-content-center align-items-center g-4 py-3">
          {brands.map((brand, index) => (
            <div key={index} className="col-4 col-md-2">
              <motion.img 
                whileHover={{ scale: 1.1, filter: 'brightness(1.5)' }}
                src={brand} 
                alt="Brand Logo" 
                className="img-fluid opacity-50 contrast-grayscale"
                style={{ maxHeight: '40px', objectFit: 'contain' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
