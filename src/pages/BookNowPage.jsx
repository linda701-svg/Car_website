import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, ArrowLeft, Users, Fuel, Settings2, Calendar, User, Mail, Phone } from 'lucide-react';
import API_BASE_URL from '../apiConfig';

const BookNowPage = ({ car, setPage }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    pickupDate: '',
    returnDate: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!car) {
    return (
      <div className="bg-black min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <h4 className="text-white tomorrow-font mb-3">No car selected.</h4>
          <button className="btn btn-premium px-4 py-2" onClick={() => setPage('carlist')}>
            Browse Fleet
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Calculate total days & total price
  const totalDays = formData.pickupDate && formData.returnDate
    ? Math.max(1, Math.ceil((new Date(formData.returnDate) - new Date(formData.pickupDate)) / (1000 * 60 * 60 * 24)))
    : 0;
  const totalPrice = totalDays * Number(car.price);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.pickupDate || !formData.returnDate) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }
    if (new Date(formData.returnDate) <= new Date(formData.pickupDate)) {
      setStatus({ type: 'error', message: 'Return date must be after pick-up date.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          pickupDate: formData.pickupDate,
          returnDate: formData.returnDate,
          carName: car.name,
          carPrice: car.price,
          carImg: car.img,
          carFuel: car.fuel,
          carSeats: car.seats,
          carTrans: car.trans
        })
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ type: 'success', message: `🎉 Booking confirmed for ${car.name}! We'll contact you at ${formData.email}.` });
        setFormData({ fullName: '', email: '', phone: '', pickupDate: '', returnDate: '' });
      } else {
        setStatus({ type: 'error', message: data.error || 'Something went wrong.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Could not connect to server. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-black min-vh-100 py-5">
      <div className="container py-4">

        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="btn btn-outline-light d-flex align-items-center gap-2 mb-5 px-4 rounded-2 anta-font text-uppercase ls-1"
          onClick={() => setPage('carlist')}
        >
          <ArrowLeft size={18} /> Back to Fleet
        </motion.button>

        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5"
        >
          <div className="d-flex align-items-center mb-2">
            <span className="text-primary fw-bold me-2 h5 mb-0">///</span>
            <span className="text-uppercase fw-bold text-gray small ls-2 anta-font">Booking</span>
          </div>
          <h2 className="text-white tomorrow-font display-5 fw-bold">Book Your <span className="text-primary">{car.name}</span></h2>
        </motion.div>

        <div className="row g-5">

          {/* LEFT: Car Summary Card */}
          <motion.div
            className="col-lg-4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="card-premium bg-darker border border-secondary border-opacity-10 overflow-hidden position-sticky" style={{ top: '100px' }}>
              {/* Feature strip */}
              <div className="bg-black border-bottom border-secondary border-opacity-10 p-2 px-3 d-flex justify-content-center gap-3 small text-gray anta-font opacity-75">
                <span className="d-flex align-items-center gap-1"><Users size={12} /> {car.seats}</span>
                <span className="opacity-25">|</span>
                <span className="d-flex align-items-center gap-1"><Fuel size={12} /> {car.fuel}</span>
                <span className="opacity-25">|</span>
                <span className="d-flex align-items-center gap-1"><Settings2 size={12} /> {car.trans}</span>
              </div>

              {/* Car Image */}
              <div className="p-4 text-center">
                <img
                  src={car.img}
                  alt={car.name}
                  className="img-fluid rounded-2 mb-4"
                  style={{ height: '200px', width: '100%', objectFit: 'cover' }}
                />
                <h4 className="text-white fw-bold tomorrow-font text-uppercase mb-1">{car.name}</h4>
                <div className="small text-primary fw-bold anta-font ls-1 mb-3">PREMIUM EDITION</div>

                <div className="d-flex justify-content-between align-items-center px-2 mb-2 border-top border-secondary border-opacity-10 pt-3">
                  <span className="text-gray anta-font small">Price Per Day</span>
                  <span className="text-white fw-bold tomorrow-font">${car.price}</span>
                </div>
                {totalDays > 0 && (
                  <>
                    <div className="d-flex justify-content-between align-items-center px-2 mb-2">
                      <span className="text-gray anta-font small">Total Days</span>
                      <span className="text-white fw-bold tomorrow-font">{totalDays}</span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center px-2 py-3 bg-primary bg-opacity-10 border border-primary border-opacity-25 rounded-2 mt-2">
                      <span className="text-primary fw-bold anta-font">Total Price</span>
                      <span className="text-primary fw-bold tomorrow-font h5 mb-0">${totalPrice}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Booking Form */}
          <motion.div
            className="col-lg-8"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="card-premium bg-darker border border-secondary border-opacity-10 p-4 p-lg-5">
              <h5 className="text-white tomorrow-font mb-4 text-uppercase ls-1">Your Details</h5>

              <form onSubmit={handleSubmit}>
                <div className="row g-4">

                  {/* Full Name */}
                  <div className="col-md-6">
                    <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font d-flex align-items-center gap-1">
                      <User size={13} /> Full Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="form-control bg-black border-secondary border-opacity-25 text-white p-3 rounded-2 shadow-none"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email */}
                  <div className="col-md-6">
                    <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font d-flex align-items-center gap-1">
                      <Mail size={13} /> Email Address <span className="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-control bg-black border-secondary border-opacity-25 text-white p-3 rounded-2 shadow-none"
                      placeholder="Enter your email"
                    />
                  </div>

                  {/* Phone */}
                  <div className="col-md-6">
                    <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font d-flex align-items-center gap-1">
                      <Phone size={13} /> Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-control bg-black border-secondary border-opacity-25 text-white p-3 rounded-2 shadow-none"
                      placeholder="Enter your phone (optional)"
                    />
                  </div>

                  {/* Spacer on md */}
                  <div className="col-md-6 d-none d-md-block" />

                  {/* Pickup Date */}
                  <div className="col-md-6">
                    <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font d-flex align-items-center gap-1">
                      <Calendar size={13} /> Pickup Date <span className="text-danger">*</span>
                    </label>
                    <input
                      type="date"
                      name="pickupDate"
                      value={formData.pickupDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                      className="form-control bg-black border-secondary border-opacity-25 text-white p-3 rounded-2 shadow-none"
                    />
                  </div>

                  {/* Return Date */}
                  <div className="col-md-6">
                    <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font d-flex align-items-center gap-1">
                      <Calendar size={13} /> Return Date <span className="text-danger">*</span>
                    </label>
                    <input
                      type="date"
                      name="returnDate"
                      value={formData.returnDate}
                      onChange={handleChange}
                      min={formData.pickupDate || new Date().toISOString().split('T')[0]}
                      required
                      className="form-control bg-black border-secondary border-opacity-25 text-white p-3 rounded-2 shadow-none"
                    />
                  </div>

                  {/* Submit */}
                  <div className="col-12 mt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-premium w-100 py-3 fw-bold text-uppercase ls-2 rounded-2 tomorrow-font text-white d-flex align-items-center justify-content-center gap-2"
                    >
                      {isSubmitting
                        ? <><span className="spinner-border spinner-border-sm" role="status" /> Processing...</>
                        : <>Confirm Booking — {totalDays > 0 ? `$${totalPrice} total` : `$${car.price}/day`}</>
                      }
                    </button>
                  </div>
                </div>
              </form>

              {/* Status Toast */}
              <AnimatePresence>
                {status.message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`mt-4 p-4 rounded-2 d-flex align-items-start gap-3 anta-font ${
                      status.type === 'success'
                        ? 'bg-success bg-opacity-10 border border-success text-success'
                        : 'bg-danger bg-opacity-10 border border-danger text-danger'
                    }`}
                  >
                    {status.type === 'success' ? <CheckCircle size={22} className="flex-shrink-0 mt-1" /> : <AlertCircle size={22} className="flex-shrink-0 mt-1" />}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BookNowPage;
