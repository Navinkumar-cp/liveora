import React from 'react';
import './common.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Liveora</h3>
          <p>Your premium PG accommodation booking partner.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <a href="/explore">Explore PGs</a>
          <a href="/contact">Contact Us</a>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@liveora.com</p>
          <p>Phone: +91 9876543210</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Liveora. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
