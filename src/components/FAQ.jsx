import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`border-bottom border-secondary border-opacity-20 mb-0`}>
      <button 
        className="btn w-100 text-start py-4 d-flex justify-content-between align-items-center shadow-none border-0 px-0" 
        onClick={onClick}
      >
        <span className={`fw-bold h5 mb-0 anta-font ls-1 text-uppercase transition-colors duration-300 ${isOpen ? 'text-primary' : 'text-white'}`}>
          {question}
        </span>
        <span className={isOpen ? 'text-primary' : 'text-white'}>
          {isOpen ? <X size={20} strokeWidth={3} /> : <Plus size={20} strokeWidth={3} />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="pb-4 text-gray opacity-75 ls-1">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { question: 'How do I book a car?', answer: 'Placerat ipsum ultricies tincidunt mauris lobortis ornare egestas aliquet. Egestas tincidunt scelerisque curabitur lectus ornare nunc. Sit massa vitae sed nibh curabitur.' },
    { question: 'Is there an age requirement?', answer: 'Placerat ipsum ultricies tincidunt mauris lobortis ornare egestas aliquet. Egestas tincidunt scelerisque curabitur lectus ornare nunc. Sit massa vitae sed nibh curabitur.' },
    { question: 'Can I rent without a credit card?', answer: 'Placerat ipsum ultricies tincidunt mauris lobortis ornare egestas aliquet. Egestas tincidunt scelerisque curabitur lectus ornare nunc. Sit massa vitae sed nibh curabitur.' },
    { question: 'What documents are required?', answer: 'Placerat ipsum ultricies tincidunt mauris lobortis ornare egestas aliquet. Egestas tincidunt scelerisque curabitur lectus ornare nunc. Sit massa vitae sed nibh curabitur.' }
  ];

  return (
    <section className="section-padding bg-black">
      <div className="container">
        {/* Header Row */}
        <div className="row align-items-end mb-5">
          <div className="col-lg-7">
            <div className="d-flex align-items-center mb-3">
              <span className="text-primary fw-bold me-2 h5 mb-0">///</span>
              <span className="text-uppercase fw-bold text-white small ls-2 anta-font">Questions & Answers</span>
            </div>
            <h2 className="display-3 fw-bold text-white tracking-tight anta-font text-uppercase">
              Everything You <br />
              Need To Know First
            </h2>
          </div>
          <div className="col-lg-5 text-lg-end">
            <p className="text-gray mb-0 fs-5 opacity-75 pe-lg-4 lh-base" style={{ maxWidth: '450px', marginLeft: 'auto' }}>
              Volutpat ac vitae lectus eget sollicitudin massa. Habitant sagittis orci eu maecenas sit at at tempor sed. Massa congue odio risus nunc mi fermentum in.
            </p>
          </div>
        </div>

        {/* Content Row */}
        <div className="row g-5 mt-4">
          <div className="col-lg-6 order-2 order-lg-1">
            <div className="accordion-custom">
              {faqs.map((faq, index) => (
                <FAQItem 
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                />
              ))}
            </div>
          </div>
          <div className="col-lg-6 order-1 order-lg-2 mb-5 mb-lg-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="rounded-4 overflow-hidden shadow-2xl h-100"
            >
              <img 
                src="https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-31.jpg" 
                alt="FAQ Car" 
                className="img-fluid w-100 h-100 object-fit-cover"
                style={{ minHeight: '400px' }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
