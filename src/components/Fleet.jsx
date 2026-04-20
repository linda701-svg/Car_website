import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Fuel, Settings2 } from 'lucide-react';
import API_BASE_URL from '../apiConfig';

const Fleet = ({ searchFilters, onRentClick }) => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/cars`);
        const data = await res.json();
        // Use backend cars or fallback to hardcoded if none/error
        if (res.ok && data.data && data.data.length > 0) {
          setCars(data.data);
        } else {
          setCars([
            { _id: '1', name: 'Velona S1', price: 95, seats: '5 Seats', fuel: 'Gasoline', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-6.png' },
            { _id: '2', name: 'Marque L7', price: 105, seats: '5 Seats', fuel: 'Hybrid', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-7.png' },
            { _id: '3', name: 'Auron X3', price: 110, seats: '5 Seats', fuel: 'Electric', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-8.png' },
            { _id: '4', name: 'Delvia T9', price: 130, seats: '5 Seats', fuel: 'Diesel', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-9.png' },
            { _id: '5', name: 'Olterra V5', price: 125, seats: '7 Seats', fuel: 'Gasoline', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-11.png' },
            { _id: '6', name: 'Revana Q8', price: 92, seats: '5 Seats', fuel: 'Gasoline', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-10.png' },
          ]);
        }
      } catch (err) {
        setCars([
          { _id: '1', name: 'Velona S1', price: 95, seats: '5 Seats', fuel: 'Gasoline', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-6.png' },
          { _id: '2', name: 'Marque L7', price: 105, seats: '5 Seats', fuel: 'Hybrid', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-7.png' },
          { _id: '3', name: 'Auron X3', price: 110, seats: '5 Seats', fuel: 'Electric', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-8.png' },
          { _id: '4', name: 'Delvia T9', price: 130, seats: '5 Seats', fuel: 'Diesel', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-9.png' },
          { _id: '5', name: 'Olterra V5', price: 125, seats: '7 Seats', fuel: 'Gasoline', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-11.png' },
          { _id: '6', name: 'Revana Q8', price: 92, seats: '5 Seats', fuel: 'Gasoline', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-10.png' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  // Filter logic
  const filteredCars = cars.filter(car => {
    const nameMatch = !searchFilters?.carName ||
      car.name.toLowerCase().includes(searchFilters.carName.toLowerCase());
    const priceMatch = !searchFilters?.maxPrice ||
      Number(car.price) <= Number(searchFilters.maxPrice);
    return nameMatch && priceMatch;
  });

  const isFiltered = searchFilters?.carName || searchFilters?.maxPrice;

  return (
    <section className="section-padding bg-black overflow-hidden">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-7 text-center">
            <div className="d-flex align-items-center justify-content-center mb-3">
              <span className="text-primary fw-bold me-2 h5 mb-0">///</span>
              <span className="text-uppercase fw-bold text-gray small ls-2 anta-font">Explore Our Fleet</span>
            </div>
            <h2 className="display-4 fw-bold mb-4 text-white tomorrow-font">Luxury Cars, Limitless Choices</h2>
            {isFiltered && (
              <div className="badge bg-primary bg-opacity-25 border border-primary text-primary px-3 py-2 rounded-2 anta-font">
                {filteredCars.length} car{filteredCars.length !== 1 ? 's' : ''} found
              </div>
            )}
          </div>
        </div>

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
          </div>
        ) : filteredCars.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-5"
          >
            <div className="display-1 mb-3" style={{ filter: 'grayscale(1)', opacity: 0.3 }}>🚗</div>
            <h4 className="text-white tomorrow-font mb-2">No cars found</h4>
            <p className="text-gray anta-font opacity-75">Try adjusting your search filters.</p>
          </motion.div>
        ) : (
          <div className="row g-4">
          {filteredCars.map((car, index) => (
            <div className="col-lg-4 col-md-6" key={car._id || car.id || index}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="card-premium h-100 border border-secondary border-opacity-10 bg-darker p-0 overflow-hidden"
              >
                {/* Header Feature Strip */}
                <div className="bg-black border-bottom border-secondary border-opacity-10 p-2 px-3 d-flex justify-content-center gap-3 small text-gray anta-font opacity-75">
                  <span className="d-flex align-items-center gap-1"><Users size={12} /> {car.seats}</span>
                  <span className="opacity-25">|</span>
                  <span className="d-flex align-items-center gap-1"><Fuel size={12} /> {car.fuel}</span>
                  <span className="opacity-25">|</span>
                  <span className="d-flex align-items-center gap-1"><Settings2 size={12} /> {car.trans}</span>
                </div>

                <div className="p-4 text-center">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    src={car.img} 
                    alt={car.name} 
                    className="img-fluid mb-4 rounded-1" 
                    style={{ height: '200px', width: '100%', objectFit: 'cover', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.5))' }} 
                  />
                  
                  <div className="d-flex justify-content-between align-items-end mt-2">
                    <div className="text-start">
                      <h4 className="fw-bold mb-1 text-white tomorrow-font text-uppercase">{car.name}</h4>
                      <div className="small text-primary fw-bold anta-font ls-1">PREMIUM EDITION</div>
                    </div>
                    <div className="text-end">
                      <div className="h4 fw-bold mb-0 text-white tomorrow-font">${car.price}</div>
                      <div className="small text-gray opacity-50">/ day</div>
                    </div>
                  </div>

                  <div className="d-grid mt-4">
                    <button
                      className="btn btn-premium py-2 rounded-1 tomorrow-font"
                      onClick={() => onRentClick && onRentClick(car)}
                    >Rent This Car</button>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Fleet;
