import React from 'react';
import AboutHero from '../components/AboutHero';
import Features from '../components/Features';
import Vision from '../components/Vision';
import Expertise from '../components/Expertise';
import CoreValues from '../components/CoreValues';
import Drivers from '../components/Drivers';

const AboutPage = () => {
  return (
    <main className="about-page">
      <AboutHero />
      <Features />
      <Vision />
      <Expertise />
      <CoreValues />
      <Drivers />
    </main>
  );
};

export default AboutPage;
