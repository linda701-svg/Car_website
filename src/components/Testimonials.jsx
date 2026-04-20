import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  { 
    name: 'Liam Vensora', 
    role: 'Freelance Photographer', 
    text: 'Volutpat ac vitae lectus eget sollicitudin massa. Habitant sagittis orci eu maecenas sit at at tempor sed.',
    location: 'Sydney',
    img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-17-3.jpg'
  },
  { 
    name: 'Aria Mendez', 
    role: 'Marketing Lead', 
    text: 'Volutpat ac vitae lectus eget sollicitudin massa. Habitant sagittis orci eu maecenas sit at at tempor sed.',
    location: 'Singapore',
    img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-17-4.jpg'
  },
  { 
    name: 'Devon Rikali', 
    role: 'Event Coordinator', 
    text: 'Volutpat ac vitae lectus eget sollicitudin massa. Habitant sagittis orci eu maecenas sit at at tempor sed.',
    location: 'London',
    img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-17-2.jpg'
  }
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-darker">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-7 text-center">
            <div className="d-flex align-items-center justify-content-center mb-3">
              <img src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/Line.png" alt="line" width="30" className="me-2" />
              <span className="text-uppercase fw-bold text-primary">What They Say</span>
            </div>
            <h2 className="display-4 fw-bold mb-4">Real Stories, Real Experiences</h2>
          </div>
        </div>

        <div className="row g-4">
          {testimonials.map((t, i) => (
            <div className="col-lg-4" key={i}>
              <div className="card-premium p-4 h-100 border border-secondary border-opacity-10 text-white">
                <div className="text-primary mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="fst-italic text-light opacity-90 mb-4">"{t.text}"</p>
                <div className="d-flex align-items-center mt-auto border-top border-secondary pt-3">
                  <img src={t.img} alt={t.name} className="rounded-circle me-3" width="40" />
                  <div>
                    <div className="fw-bold text-white">{t.name}</div>
                    <div className="small text-primary">{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
