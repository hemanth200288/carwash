import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import './HorizontalScroll.css';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'Mobile App',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop',
    category: 'App Development'
  },
  {
    id: 2,
    title: 'E-Commerce',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    category: 'Web Development'
  },
  {
    id: 3,
    title: 'Dashboard',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    category: 'Analytics'
  },
  {
    id: 4,
    title: 'Creative Studio',
    image: 'https://images.unsplash.com/photo-1522542550221-31fd8572f2d7?w=800&h=600&fit=crop',
    category: 'Design Tool'
  },
  {
    id: 5,
    title: 'SaaS Platform',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop',
    category: 'B2B'
  },
  {
    id: 6,
    title: 'Fintech App',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
    category: 'Finance'
  }
];

function HorizontalScroll() {
  const wrapperRef = React.useRef(null);
  const containerRef = React.useRef(null);
  const panelsRef = React.useRef([]);

  useGSAP(() => {
    const panels = gsap.utils.toArray('.project-panel');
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

    return () => {
      scrollTween.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={wrapperRef} className="horizontal-scroll-wrapper">
      <div ref={containerRef} className="horizontal-scroll-container">
        {projects.map((project, index) => (
          <div key={project.id} className="project-panel">
            <div className="project-image-wrapper">
              <img 
                src={project.image} 
                alt={project.title}
                className="project-image"
                loading="lazy"
              />
              <div className="project-overlay">
                <span className="project-category">{project.category}</span>
              </div>
            </div>
            <div className="project-info">
              <span className="project-number">0{project.id}</span>
              <h2 className="project-title">{project.title}</h2>
              <p className="project-description">
                High-performance web application with cutting-edge technologies 
                and seamless user experience.
              </p>
              <a href="#" className="project-link">
                View Project
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HorizontalScroll;
