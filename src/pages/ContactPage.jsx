import React from 'react';
import ContactHero from '../components/ContactHero';
import BookingForm from '../components/BookingForm';
import ContactDetails from '../components/ContactDetails';
import ContactForm from '../components/ContactForm';
import FAQ from '../components/FAQ';

const ContactPage = () => {
  return (
    <main className="contact-page">
      <ContactHero />
      
      <ContactDetails />
      <ContactForm />
      <FAQ />
    </main>
  );
};

export default ContactPage;
