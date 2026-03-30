import React, { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Component Imports
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PopularDishes from './components/PopularDishes';
import CTA from './components/CTA';
import About from './components/About';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  // Smooth scroll progress bar at the top
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="font-sans text-white bg-black min-h-screen scroll-smooth">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-light via-primary to-primary-gold transform origin-left z-[60]"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <PopularDishes />
        <CTA />
        <About />
        <Location />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
