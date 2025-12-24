import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import FullScreenGallery from './components/FullScreenGallery.jsx';
import CurveSwipe from './components/CurveSwipe.jsx';
import Hero from './components/Hero.jsx';
import Navigation from './components/Navigation.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function App() {
  const mainRef = useRef(null);

  useGSAP(() => {
    gsap.set('body', { backgroundColor: '#0a0a0a' });
  }, []);

  return (
    <div ref={mainRef} className="app">
      <Navigation />
      <Hero />
      <FullScreenGallery />
      <CurveSwipe />
      <Footer />
    </div>
  );
}

export default App;
