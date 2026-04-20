import React from 'react';
import { Phone, MapPin, Mail } from 'lucide-react';

const ContactDetails = () => {
  const details = [
    { icon: <Phone />, title: 'CUSTOMER SUPPORT', info: '+1 800 234 5678' },
    { icon: <MapPin />, title: 'HEAD OFFICE', info: '23-A Hudson Street, New York, NY' },
    { icon: <Mail />, title: 'PARTNERSHIPS', info: 'partners@tripcar.com' }
  ];

  return (
    <section className="section-padding bg-black border-top border-secondary border-opacity-10">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="position-relative overflow-hidden rounded-1 border border-secondary border-opacity-10">
              <img 
                src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-19.jpg" 
                alt="Contact" 
                className="img-fluid transition-transform duration-700 hover-scale-105"
              />
            </div>
          </div>
          <div className="col-lg-6 ps-lg-5 text-white">
            <div className="d-flex align-items-center mb-3">
              <span className="text-primary fw-bold me-2 h5 mb-0">///</span>
              <span className="text-uppercase fw-bold text-gray small ls-2 anta-font">Contact Tripcar</span>
            </div>
            <h2 className="display-4 fw-bold mb-4 text-uppercase anta-font tracking-tighter">Reach Us For Any Assistance</h2>
            <p className="text-gray mb-5 opacity-75">
              Volutpat ac vitae lectus eget sollicitudin massa. Habitant sagittis orci eu maecenas sit at at tempor sed. Massa congue odio risus nunc mi fermentum in.
            </p>
            
            <div className="contact-info-list">
              {details.map((item, index) => (
                <div className="d-flex align-items-start mb-4" key={index}>
                  <div className="bg-primary bg-opacity-10 p-3 rounded-circle text-primary me-4">
                    {React.cloneElement(item.icon, { size: 24 })}
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1 anta-font ls-1 tracking-wider text-uppercase text-white">{item.title}</h5>
                    <p className="text-gray mb-0 opacity-75">{item.info}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactDetails;
