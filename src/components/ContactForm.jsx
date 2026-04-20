import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import API_BASE_URL from '../apiConfig';

const ContactForm = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [status, setStatus] = useState({ type: '', message: '' });

  const onSubmit = async (data) => {
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const resData = await res.json();

      if (res.ok) {
        setStatus({ type: 'success', message: resData.message || 'Message sent successfully!' });
        reset();
      } else {
        setStatus({ type: 'error', message: resData.error || 'Failed to send message.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Could not connect to server. Please try again later.' });
    } finally {
      setTimeout(() => setStatus({ type: '', message: '' }), 5000);
    }
  };

  return (
    <section className="section-padding bg-black border-bottom border-secondary border-opacity-10">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="text-center mb-5">
              <div className="d-flex align-items-center justify-content-center mb-3">
                <span className="text-primary fw-bold me-2 h5 mb-0">///</span>
                <span className="text-uppercase fw-bold text-gray small ls-2 anta-font">Send a Message</span>
              </div>
              <h2 className="display-5 fw-bold text-white uppercase tomorrow-font">How Can We Help You?</h2>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="card-premium p-4 p-md-5 bg-darker rounded-2 border border-secondary border-opacity-10">
              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font">Your Name *</label>
                  <input 
                    type="text" 
                    {...register("name", { required: "Name is required" })}
                    className={`form-control bg-black text-white p-3 rounded-1 shadow-none focus-primary ${errors.name ? 'border-danger' : 'border-secondary border-opacity-25'}`} 
                    placeholder="John Doe" 
                  />
                  {errors.name && <small className="text-danger mt-1 d-block anta-font">{errors.name.message}</small>}
                </div>
                <div className="col-md-6">
                  <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font">Your Email *</label>
                  <input 
                    type="email" 
                    {...register("email", { 
                      required: "Email is required",
                      pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
                    })}
                    className={`form-control bg-black text-white p-3 rounded-1 shadow-none focus-primary ${errors.email ? 'border-danger' : 'border-secondary border-opacity-25'}`}  
                    placeholder="john@example.com" 
                  />
                  {errors.email && <small className="text-danger mt-1 d-block anta-font">{errors.email.message}</small>}
                </div>
                <div className="col-12">
                  <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font">Subject</label>
                  <input 
                    type="text" 
                    {...register("subject")}
                    className="form-control bg-black border-secondary border-opacity-25 text-white p-3 rounded-1 shadow-none focus-primary" 
                    placeholder="Inquiry Topic" 
                  />
                </div>
                <div className="col-12">
                  <label className="form-label text-gray small text-uppercase fw-bold ls-1 anta-font">Message *</label>
                  <textarea 
                    {...register("message", { required: "Message cannot be empty", minLength: { value: 10, message: "Message must be at least 10 characters" } })}
                    rows="5"
                    className={`form-control bg-black text-white p-3 rounded-1 shadow-none focus-primary resize-none ${errors.message ? 'border-danger' : 'border-secondary border-opacity-25'}`} 
                    placeholder="Write your message here..." 
                  ></textarea>
                  {errors.message && <small className="text-danger mt-1 d-block anta-font">{errors.message.message}</small>}
                </div>
                <div className="col-12 mt-4 text-center">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="btn px-5 py-3 fw-bold text-uppercase ls-1 rounded-1 tomorrow-font d-inline-flex align-items-center gap-2 text-white border-0" 
                    style={{ backgroundColor: 'var(--primary-color)', transition: 'background-color 0.3s ease' }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#cc0000'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color)'}
                  >
                    {isSubmitting ? (
                      <span className="spinner-border spinner-border-sm" role="status"></span>
                    ) : <Send size={18} />}
                    {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                  </button>
                </div>
              </div>

              {/* Toast Notification */}
              <AnimatePresence>
                {status.message && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`mt-4 p-3 rounded-2 d-flex align-items-center justify-content-center gap-2 anta-font fw-bold ${status.type === 'success' ? 'bg-success bg-opacity-10 border border-success text-success' : 'bg-danger bg-opacity-10 border border-danger text-danger'}`}
                  >
                    {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                    {status.message}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
