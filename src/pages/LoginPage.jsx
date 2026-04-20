import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, Eye, EyeOff, ShieldCheck } from 'lucide-react';

import API_BASE_URL from '../apiConfig';

const LoginPage = ({ onLoginSuccess, setPage }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('adminToken', data.token);
        // Instant feedback before state update
        setLoading(false);
        onLoginSuccess(data.token);
      } else {
        setError(data.error || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      setError('Technical error: Could not connect to authentication server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black min-vh-100 d-flex align-items-center justify-content-center px-3 py-5 overflow-hidden position-relative">
      
      {/* Background Glow */}
      <div 
        className="position-absolute translate-middle-x rounded-circle opacity-25 blur-3xl"
        style={{ 
          width: '600px', 
          height: '600px', 
          background: 'radial-gradient(circle, var(--primary-color) 0%, transparent 70%)',
          top: '-10%',
          left: '50%',
          zIndex: 0,
          filter: 'blur(100px)'
        }}
      />

      <motion.div 
        className="card-premium bg-darker p-4 p-lg-5 border border-secondary border-opacity-10 position-relative z-1"
        style={{ width: '100%', maxWidth: '450px' }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="text-center mb-5">
           <div className="bg-primary d-inline-flex p-3 rounded-3 mb-3 shadow-lg">
             <ShieldCheck size={32} color="white" />
           </div>
           <h2 className="text-white tomorrow-font fw-bold mb-1">TRIPCAR <span className="text-primary">ADMIN</span></h2>
           <p className="text-gray small text-uppercase ls-2 anta-font opacity-50">Authorized Personnel Only</p>
        </div>

        {error && (
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="alert alert-danger mb-4 py-2 small anta-font border-0 rounded-1 d-flex align-items-center gap-2"
            >
                <Lock size={14} /> {error}
            </motion.div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label text-gray small text-uppercase fw-bold ls-1 d-flex align-items-center gap-2 mb-2">
              <Mail size={14} /> Email Address
            </label>
            <input 
              type="email" 
              required
              autoComplete="off"
              className="form-control bg-black border-secondary border-opacity-25 text-white p-3 rounded-1 shadow-none"
              placeholder="email@gmail.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="mb-5 position-relative">
            <label className="form-label text-gray small text-uppercase fw-bold ls-1 d-flex align-items-center gap-2 mb-2">
              <Lock size={14} /> Password
            </label>
            <div className="position-relative">
                <input 
                type={showPassword ? "text" : "password"} 
                required
                autoComplete="new-password"
                className="form-control bg-black border-secondary border-opacity-25 text-white p-3 rounded-1 shadow-none"
                placeholder="••••••••"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                />
                <button 
                type="button"
                className="btn position-absolute top-50 end-0 translate-middle-y text-gray border-0 bg-transparent px-3"
                onClick={() => setShowPassword(!showPassword)}
                >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn btn-premium w-100 py-3 rounded-1 fw-bold text-uppercase ls-2 tomorrow-font text-white mb-4"
          >
            {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}
            {loading ? 'Authenticating...' : 'Access Dashboard'}
          </button>
          
          <button 
            type="button" 
            className="btn btn-link w-100 text-gray small text-decoration-none anta-font opacity-50 hover-opacity-100"
            onClick={() => setPage('home')}
          >
            Back to Public Site
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;
