import React from 'react';
import { ThumbsUp, Shield, Clock, Zap, Globe, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const CoreValues = () => {
  const values = [
    { icon: <ThumbsUp />, title: 'CUSTOMER FIRST', desc: 'Volutpat ac vitae lectus eget sollicitudin massa.' },
    { icon: <Shield />, title: 'SAFETY ALWAYS', desc: 'Habitant sagittis orci eu maecenas sit at at tempor sed.' },
    { icon: <Clock />, title: 'ON-TIME SERVICE', desc: 'Massa congue odio risus nunc.' },
    { icon: <Zap />, title: 'SEAMLESS FLOW', desc: 'Volutpat ac vitae lectus eget sollicitudin massa.' },
    { icon: <Globe />, title: 'SMART MOBILITY', desc: 'Habitant sagittis orci eu maecenas sit at at tempor sed.' },
    { icon: <Star />, title: 'QUALITY DRIVEN', desc: 'Massa congue odio risus nunc.' }
  ];

  return (
    <section className="section-padding bg-black border-top border-secondary border-opacity-10">
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-7">
            <div className="d-flex align-items-center justify-content-center mb-3 text-uppercase fw-bold text-primary small ls-2">
              <span className="me-2 h5 mb-0">///</span>
              <span className="text-white anta-font">Our Core Values</span>
            </div>
            <h2 className="display-4 fw-bold text-white anta-font text-uppercase">Principles That Drive Us</h2>
          </div>
        </div>

        <div className="row g-4">
          {values.map((v, i) => (
            <div className="col-lg-4 col-md-6" key={i}>
              <motion.div 
                whileHover={{ y: -10 }}
                className="card-premium p-5 text-center h-100 border border-secondary border-opacity-10 rounded-1"
              >
                <div className="text-primary bg-primary bg-opacity-10 w-16 h-16 d-flex align-items-center justify-content-center rounded-circle mx-auto mb-4" style={{ width: '64px', height: '64px' }}>
                  {React.cloneElement(v.icon, { size: 30 })}
                </div>
                <h4 className="fw-bold mb-3 text-white anta-font ls-1">{v.title}</h4>
                <p className="text-gray mb-0 small opacity-75">{v.desc}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
