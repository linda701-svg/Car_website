import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, User, Mail, Car, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import API_BASE_URL from '../apiConfig';

const BookedDetailPage = () => {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setSearched(true);
    setError('');
    
    try {
      const res = await fetch(`${API_BASE_URL}/bookings`);
      const data = await res.json();
      
      if (res.ok) {
        // Filter by email on client side if backend doesn't have a specific endpoint
        const userBookings = data.data.filter(b => b.email.toLowerCase() === email.toLowerCase());
        setBookings(userBookings);
      } else {
        setError('Failed to fetch bookings. Please try again.');
      }
    } catch (err) {
      setError('Could not connect to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black min-vh-100 py-5">
      <div className="container py-5">
        
        {/* Header */}
        <div className="text-center mb-5">
          <div className="d-flex align-items-center justify-content-center mb-2">
            <span className="text-primary fw-bold me-2 h5 mb-0">///</span>
            <span className="text-uppercase fw-bold text-gray small ls-2 anta-font">Lookup Status</span>
          </div>
          <h2 className="text-white tomorrow-font display-4 fw-bold">Your Booked <span className="text-primary">Details</span></h2>
          <p className="text-gray opacity-75 anta-font max-w-600 mx-auto mt-3">
            Enter the email address you used during booking to check your current reservation status and details.
          </p>
        </div>

        {/* Search Box */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-6">
            <form onSubmit={handleSearch} className="card-premium bg-darker p-4 border border-secondary border-opacity-10 d-flex gap-2">
              <div className="flex-grow-1 position-relative">
                <Mail className="position-absolute top-50 start-0 translate-middle-y ms-3 text-gray opacity-50" size={18} />
                <input 
                  type="email" 
                  placeholder="Enter your email address..."
                  className="form-control bg-black border-secondary border-opacity-25 text-white ps-5 py-3 shadow-none transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="btn btn-premium px-4 d-flex align-items-center gap-2 tomorrow-font fw-bold text-uppercase ls-1"
              >
                {loading ? <span className="spinner-border spinner-border-sm" /> : <Search size={18} />}
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Results */}
        <div className="row g-4 justify-content-center">
          {searched && bookings.length === 0 && !loading && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-center py-5"
            >
              <div className="display-1 opacity-10 mb-3">🔍</div>
              <h4 className="text-white tomorrow-font">No bookings found</h4>
              <p className="text-gray anta-font">We couldn't find any reservations associated with <strong>{email}</strong>.</p>
            </motion.div>
          )}

          {bookings.map((booking, index) => (
            <motion.div 
              key={booking._id}
              className="col-lg-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="card-premium bg-darker border border-secondary border-opacity-10 overflow-hidden">
                <div className="p-4 p-md-5">
                  <div className="row g-4 align-items-center">
                    
                    {/* Car Info */}
                    <div className="col-md-4 text-center border-end border-secondary border-opacity-10 pe-md-5">
                      <img 
                        src={booking.carImg} 
                        alt={booking.carName} 
                        className="img-fluid rounded-2 mb-3 shadow-lg"
                        style={{ maxHeight: '120px' }}
                      />
                      <h5 className="text-white tomorrow-font text-uppercase fw-bold mb-1">{booking.carName}</h5>
                      <div className="badge bg-primary bg-opacity-10 border border-primary border-opacity-25 text-primary anta-font ls-1 px-3 py-2 rounded-1 mt-2">
                        ${booking.carPrice} / DAY
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="col-md-8 ps-md-5">
                      <div className="d-flex justify-content-between align-items-start mb-4">
                        <div>
                          <div className="small text-gray text-uppercase fw-bold ls-1 anta-font opacity-50 mb-1">Reservation ID</div>
                          <div className="text-white small fw-bold font-monospace opacity-75">{booking._id}</div>
                        </div>
                        <div className="text-end">
                           <div className="small text-gray text-uppercase fw-bold ls-1 anta-font opacity-50 mb-1">Status</div>
                           <span className={`badge px-3 py-2 rounded-1 d-flex align-items-center gap-2 anta-font ${
                             booking.status === 'Confirmed' ? 'bg-success bg-opacity-10 text-success border border-success' : 
                             booking.status === 'Cancelled' ? 'bg-danger bg-opacity-10 text-danger border border-danger' : 
                             'bg-warning bg-opacity-10 text-warning border border-warning'
                           }`}>
                             {booking.status === 'Confirmed' ? <CheckCircle size={14} /> : booking.status === 'Cancelled' ? <AlertCircle size={14} /> : <Clock size={14} />}
                             {booking.status.toUpperCase()}
                           </span>
                        </div>
                      </div>

                      <div className="row g-4">
                        <div className="col-6">
                           <div className="small text-gray text-uppercase fw-bold ls-1 anta-font opacity-50 mb-2">Pick-up Date</div>
                           <div className="text-white d-flex align-items-center gap-2">
                             <Calendar size={16} className="text-primary" />
                             {new Date(booking.pickupDate).toLocaleDateString(undefined, { dateStyle: 'long' })}
                           </div>
                        </div>
                        <div className="col-6">
                           <div className="small text-gray text-uppercase fw-bold ls-1 anta-font opacity-50 mb-2">Return Date</div>
                           <div className="text-white d-flex align-items-center gap-2">
                             <Calendar size={16} className="text-primary" />
                             {new Date(booking.returnDate).toLocaleDateString(undefined, { dateStyle: 'long' })}
                           </div>
                        </div>
                        <div className="col-12 mt-4 pt-3 border-top border-secondary border-opacity-10">
                          <div className="d-flex align-items-center gap-2 text-gray small anta-font">
                            <User size={14} /> Registered to: <span className="text-white fw-bold">{booking.fullName}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default BookedDetailPage;
