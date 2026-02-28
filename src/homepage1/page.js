import React from 'react';
import './global.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import ProductGrid from './components/ProductGrid';
import Deal from './components/Deal';
import Footer from './components/Footer';

const HomePage = () => {
  return (
    <div className="homepage-container">
      <Navbar />
      <Hero />
      <Collections />
      <ProductGrid />
      <Deal />
      <Footer />
    </div>
  );
};

export default HomePage;