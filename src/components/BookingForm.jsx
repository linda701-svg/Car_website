import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';

const BookingForm = ({ onSearch }) => {
  const [carName, setCarName] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch({ carName, maxPrice });
  };

  const handleClear = () => {
    setCarName('');
    setMaxPrice('');
    if (onSearch) onSearch({ carName: '', maxPrice: '' });
  };

  return (
    <section className="py-5 bg-black border-bottom border-secondary border-opacity-10">
      <div className="container">
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="card-premium p-4 p-lg-5 bg-darker rounded-1 border border-secondary border-opacity-10">
            <div className="row g-4 align-items-end">
              <div className="col-lg-4 col-md-6">
                <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font">Car Name</label>
                <input
                  type="text"
                  className="form-control bg-black border-secondary border-opacity-25 text-white p-3 rounded-1 shadow-none"
                  placeholder="e.g. BMW, Nissan..."
                  value={carName}
                  onChange={e => setCarName(e.target.value)}
                />
              </div>

              <div className="col-lg-4 col-md-6">
                <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font">Max Price Per Day ($)</label>
                <input
                  type="number"
                  min="0"
                  className="form-control bg-black border-secondary border-opacity-25 text-white p-3 rounded-1 shadow-none"
                  placeholder="e.g. 150"
                  value={maxPrice}
                  onChange={e => setMaxPrice(e.target.value)}
                />
              </div>

              <div className="col-lg-2 col-md-6 d-flex align-items-end">
                <button
                  type="submit"
                  className="btn btn-premium w-100 p-3 fw-bold text-uppercase ls-1 rounded-1 tomorrow-font text-white d-flex align-items-center justify-content-center gap-2"
                >
                  <Search size={18} /> Search 
                </button>
              </div>

              <div className="col-lg-2 col-md-6 d-flex align-items-end">
                <button
                  type="button"
                  onClick={handleClear}
                  className="btn btn-outline-secondary w-100 p-3 fw-bold text-uppercase ls-1 rounded-1 tomorrow-font d-flex align-items-center justify-content-center gap-2"
                >
                  <X size={18} /> Clear
                </button>
              </div>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingForm;
