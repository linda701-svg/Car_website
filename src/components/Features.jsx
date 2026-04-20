import React from 'react';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';

const Features = () => {
  const features = [
    { icon: <Clock size={40} strokeWidth={1.5} />, title: 'On-Time Guarantee' },
    { icon: <MapPin size={40} strokeWidth={1.5} />, title: 'Wide Coverage' },
    { icon: <ShieldCheck size={40} strokeWidth={1.5} />, title: 'Full Insurance' }
  ];

  return (
    <section className="bg-black py-5 border-bottom border-secondary border-opacity-10">
      <div className="container">
        <div className="row g-4 align-items-center justify-content-between">
          {features.map((f, i) => (
            <div className="col-lg-4 col-md-6" key={i}>
              <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-4">
                <div className="text-primary opacity-75">
                  {f.icon}
                </div>
                <div>
                  <h3 className="h4 fw-bold mb-0 tomorrow-font text-white text-uppercase ls-1">{f.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
