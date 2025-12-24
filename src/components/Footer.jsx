import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <h2>Ready for a showroom shine?</h2>
        <div className="footer-links">
          <a href="tel:+1234567890" className="footer-link">
            Call Us
          </a>
          <a href="mailto:booking@carwash.com" className="footer-link">
            Email
          </a>
          <a href="#" className="footer-link">
            Instagram
          </a>
          <a href="#" className="footer-link">
            Facebook
          </a>
        </div>
        <p className="footer-bottom">© 2025 CarWash Pro. Premium Mobile Detailing.</p>
      </div>
    </footer>
  );
}

export default Footer;
