import React from 'react';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="navigation">
      <a href="#" className="logo">
        <span>C</span><span>A</span><span>R</span><span>W</span><span>A</span><span>S</span><span>H</span>
      </a>
      <ul className="nav-links">
        <li><a href="#services">SERVICES</a></li>
        <li><a href="#about">ABOUT</a></li>
        <li><a href="#contact">CONTACT</a></li>
      </ul>
      <a href="#contact" className="cta-button">BOOK NOW</a>
    </nav>
  );
}

export default Navigation;
