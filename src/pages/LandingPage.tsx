import React from 'react';
import { Header } from '../components/blocks/Header';
import { Hero } from '../components/blocks/Hero';
import { PickTheSun } from '../components/blocks/PickTheSun';
import { Features } from '../components/blocks/Features';
import { Testimonials } from '../components/blocks/Testimonials';
import { CaseStudies } from '../components/blocks/CaseStudies';
import { Footer } from '../components/blocks/Footer';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen font-sans text-gray-900 bg-white">
      <Header />
      <main>
        <Hero />
        <PickTheSun />
        <Features />
        <Testimonials />
        <CaseStudies />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
