import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const tagsRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out'
    })
    .from(subtitleRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6')
    .from(tagsRef.current.children, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out'
    }, '-=0.4');
  }, []);

  return (
    <section ref={heroRef} className="hero">
      <div className="hero-content">
        <h1 ref={titleRef} className="hero-title">
          Professional Car Wash <span className="highlight">At Your Doorstep</span>
        </h1>
        <p ref={subtitleRef} className="hero-subtitle">
          Premium mobile car detailing services that come to you. 
          No more waiting in lines. No more driving to the wash. 
          Just showroom-quality results wherever you are.
        </p>
        <div ref={tagsRef} className="hero-tags">
          <span className="tag">Door-to-Door Service</span>
          <span className="tag">Eco-Friendly Products</span>
          <span className="tag">Expert Technicians</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
