import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import './FullScreenGallery.css';

gsap.registerPlugin(ScrollTrigger);

const carWashServices = [
  {
    id: 1,
    title: 'Premium Detailing',
    subtitle: 'Complete Interior & Exterior',
    description: 'Our flagship service includes comprehensive interior deep cleaning, exterior hand wash, clay bar treatment, paint correction, and ceramic coating application for showroom-quality results.',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1920&h=1080&fit=crop',
    features: ['Interior Deep Clean', 'Paint Correction', 'Ceramic Coating', '24-Hour Protection']
  },
  {
    id: 2,
    title: 'Express Wash',
    subtitle: 'Quick & Efficient',
    description: 'Perfect for busy professionals. Get a thorough exterior wash, wheel cleaning, tire shine, and quick interior vacuum in just 45 minutes at your doorstep.',
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1920&h=1080&fit=crop',
    features: ['45-Minute Service', 'Exterior Wash', 'Wheel Cleaning', 'Interior Vacuum']
  },
  {
    id: 3,
    title: 'Fleet Service',
    subtitle: 'Corporate Solutions',
    description: 'Specialized packages for business fleets. Maintain your company vehicles with scheduled maintenance, priority booking, and detailed service reports.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&h=1080&fit=crop',
    features: ['Bulk Discounts', 'Priority Scheduling', 'Service Reports', 'Dedicated Manager']
  },
  {
    id: 4,
    title: 'Eco-Friendly',
    subtitle: 'Sustainable Cleaning',
    description: 'Environmentally conscious cleaning using biodegradable products and water-saving techniques. Same premium results with minimal environmental impact.',
    image: 'https://images.unsplash.com/photo-1503376763036-066120622c74?w=1920&h=1080&fit=crop',
    features: ['Biodegradable Products', 'Water-Saving Tech', 'Zero Harm Chemicals', 'Green Certified']
  }
];

function FullScreenGallery() {
  const wrapperRef = React.useRef(null);
  const containerRef = React.useRef(null);
  const panelsRef = React.useRef([]);

  useGSAP(() => {
    const panels = gsap.utils.toArray('.full-screen-panel');
    panelsRef.current = panels;

    const totalWidth = panels.reduce((acc, panel) => acc + panel.offsetWidth, 0);

    const scrollTween = gsap.to(panels, {
      xPercent: -100 * (panels.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: wrapperRef.current,
        pin: true,
        scrub: 1,
        snap: 1 / (panels.length - 1),
        end: () => '+=' + totalWidth,
        invalidateOnRefresh: true
      }
    });

    gsap.utils.toArray('.premium-box').forEach((box, i) => {
      gsap.from(box, {
        y: 100,
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: box,
          containerAnimation: scrollTween,
          start: 'left center',
          end: 'right center',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.from(box.querySelector('.box-title'), {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power2.out'
      });

      gsap.from(box.querySelector('.box-subtitle'), {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power2.out'
      });

      gsap.from(box.querySelector('.box-description'), {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: 'power2.out'
      });

      gsap.from(box.querySelectorAll('.feature-item'), {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.5,
        ease: 'power2.out'
      });

      gsap.from(box.querySelector('.box-cta'), {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.8,
        ease: 'power2.out'
      });
    });

    gsap.utils.toArray('.panel-number').forEach((number) => {
      gsap.from(number, {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: number,
          containerAnimation: scrollTween,
          start: 'left 60%',
          toggleActions: 'play none none reverse'
        }
      });
    });

    return () => {
      scrollTween.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={wrapperRef} className="full-screen-wrapper">
      <div ref={containerRef} className="full-screen-container">
        {carWashServices.map((service, index) => (
          <div key={service.id} className="full-screen-panel">
            <div className="panel-background">
              <img 
                src={service.image} 
                alt={service.title}
                className="panel-image"
              />
              <div className="panel-overlay"></div>
            </div>
            <div className="panel-number">0{service.id}</div>
            
            <div className="premium-box">
              <div className="box-content">
                <h2 className="box-title">{service.title}</h2>
                <p className="box-subtitle">{service.subtitle}</p>
                <p className="box-description">{service.description}</p>
                
                <ul className="feature-list">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="feature-item">
                      <svg className="feature-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M5 10l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="box-cta">
                  Book Now
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FullScreenGallery;
