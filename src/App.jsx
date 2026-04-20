import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Programs from './components/Programs';
import ContentSection from './components/ContentSection';
import Transformation from './components/Transformation';
import Philosophy from './components/Philosophy';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ScrollToTop from './components/ScrollToTop';
import MusicToggle from './components/MusicToggle';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <CustomCursor />
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loading" />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-x-hidden"
          >
            <Navbar />
            <Hero />
            <About />
            <Services />
            <Programs />
            <ContentSection />
            {/* <Transformation /> */}
            <Philosophy />
            <Contact />
            <Footer />
            <ScrollToTop />
            <MusicToggle />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
