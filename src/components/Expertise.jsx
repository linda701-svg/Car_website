import React from 'react';
import { motion } from 'framer-motion';

const Expertise = () => {
  const skills = [
    { title: 'Effortless Booking System', value: 95 },
    { title: 'Fleet Quality & Maintenance', value: 90 },
    { title: 'Customer Support Response', value: 92 }
  ];

  return (
    <section className="section-padding bg-black">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 pr-lg-5 mb-5 mb-lg-0">
            <div className="d-flex align-items-center mb-3">
              <img src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Line.png" alt="line" width="30" className="me-2" />
              <span className="text-uppercase fw-bold text-primary">Our Expertise</span>
            </div>
            <h2 className="display-4 fw-bold mb-4">Years Of Service, Proven Performance</h2>
            <p className="text-gray mb-5">
              Volutpat ac vitae lectus eget sollicitudin massa. Habitant sagittis orci eu maecenas sit at at tempor sed. Massa congue odio risus nunc mi fermentum in.
            </p>
            
            <div className="skills-container">
              {skills.map((skill, index) => (
                <div className="mb-4" key={index}>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="fw-bold text-white ls-1">{skill.title}</span>
                    <span className="text-primary fw-bold anta-font">{skill.value}%</span>
                  </div>
                  <div className="progress bg-dark" style={{ height: '8px' }}>
                    <motion.div 
                      className="progress-bar bg-primary" 
                      role="progressbar" 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.value}%` }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <div className="position-relative overflow-hidden rounded-5 shadow-2xl">
              <img 
                src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-21.png" 
                alt="Expertise" 
                className="img-fluid transition-transform duration-700 hover-scale-110"
              />
              <div className="position-absolute top-50 start-50 translate-middle">
                <button className="btn btn-primary rounded-circle p-4 shadow-lg pulse-animation">
                  <img src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Play-Icon.png" alt="play" width="30" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
