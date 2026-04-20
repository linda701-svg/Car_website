import React, { useState } from 'react';
import CarHero from '../components/CarHero';
import BookingForm from '../components/BookingForm';
import Fleet from '../components/Fleet';
import WhyUs from '../components/WhyUs';
import Testimonials from '../components/Testimonials';

const CarListPage = ({ onRentClick }) => {
  const [searchFilters, setSearchFilters] = useState({ carName: '', maxPrice: '' });

  return (
    <main className="car-list-page">
      <CarHero />
      <BookingForm onSearch={setSearchFilters} />
      <Fleet searchFilters={searchFilters} onRentClick={onRentClick} />
      <WhyUs />
      <Testimonials />
    </main>
  );
};

export default CarListPage;
