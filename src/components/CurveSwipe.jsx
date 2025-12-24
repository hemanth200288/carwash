import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import MotionPathPlugin from 'gsap/MotionPathPlugin';
import './CurveSwipe.css';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

function CurveSwipe() {
  const sectionRef = React.useRef(null);
  const pathRef = React.useRef(null);
  const path2Ref = React.useRef(null);
  const textRef = React.useRef(null);
  const circleRef = React.useRef(null);
  const contentRef = React.useRef(null);

  useGSAP(() => {
    const path = pathRef.current;
    const path2 = path2Ref.current;
    const circle = circleRef.current;
    const content = contentRef.current;

    if (path && path2) {
      const pathLength = path.getTotalLength();
      const pathLength2 = path2.getTotalLength();

      gsap.set([path, path2], {
        strokeDasharray: [pathLength, pathLength2],
        strokeDashoffset: [pathLength, pathLength2]
      });

      gsap.to([path, path2], {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1
        }
      });
    }

    if (circle) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 30%',
          scrub: 1
        }
      });

      tl.to(circle, {
        motionPath: {
          path: '#curvePath1',
          align: '#curvePath1',
          alignOrigin: [0.5, 0.5],
          autoRotate: true
        },
        duration: 2,
        ease: 'none'
      });

      gsap.fromTo(circle, 
        { scale: 0, opacity: 0 },
        {
          scale: 1.5,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'top 70%',
            scrub: 1
          }
        }
      );
    }

    if (content) {
      gsap.from(content, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.from(content.querySelectorAll('.curve-feature'), {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 40%',
          toggleActions: 'play none none reverse'
        }
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="curve-swipe-section">
      <div className="curve-container">
        <svg 
          className="curve-svg" 
          viewBox="0 0 1200 200" 
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4ade80" stopOpacity={1} />
              <stop offset="100%" stopColor="#22c55e" stopOpacity={1} />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#86efac" stopOpacity={1} />
              <stop offset="100%" stopColor="#4ade80" stopOpacity={1} />
            </linearGradient>
          </defs>
          
          <path
            id="curvePath1"
            ref={pathRef}
            className="curve-path curve-path-1"
            d="M0,100 C300,0 400,200 600,100 S900,0 1200,100"
            fill="none"
            strokeWidth="3"
            stroke="url(#gradient1)"
          />
          
          <path
            id="curvePath2"
            ref={path2Ref}
            className="curve-path curve-path-2"
            d="M0,120 C300,20 400,220 600,120 S900,20 1200,120"
            fill="none"
            strokeWidth="2"
            stroke="url(#gradient2)"
          />

          <circle
            ref={circleRef}
            className="curve-circle"
            r="12"
            fill="#4ade80"
            stroke="#ffffff"
            strokeWidth="3"
          />
        </svg>
        
        <div ref={textRef} className="curve-content">
          <h2 className="curve-title">Why Choose Us?</h2>
          <p className="curve-subtitle">Experience the difference with our premium mobile car detailing services</p>
          
          <div ref={contentRef} className="curve-features">
            <div className="curve-feature">
              <div className="feature-icon-wrapper">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3>Convenience First</h3>
              <p>We come to your home or office, saving you valuable time</p>
            </div>
            
            <div className="curve-feature">
              <div className="feature-icon-wrapper">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3>Safe & Secure</h3>
              <p>Fully insured professionals with background-checked staff</p>
            </div>
            
            <div className="curve-feature">
              <div className="feature-icon-wrapper">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h3>100% Satisfaction</h3>
              <p>We're not happy until you're completely satisfied</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CurveSwipe;
