import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-logo">
          Dev<span className="text-gradient">Space.</span>
        </div>
        
        <p className="footer-text">
          &copy; {currentYear} John Doe. All rights reserved.
        </p>
        
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
