import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section id="home" className="section hero-section">
      <div className="bg-glow"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="status-badge">
            <span className="dot"></span>
            Available for Work
          </div>
          
          <h1 className="hero-title">
            Hi, I'm <br/>
            <span className="text-gradient">Yashaswini</span>
          </h1>
          
          <p className="hero-subtitle">
            I specialize in crafting high-quality, modern web applications with a focus on performance, aesthetics, and user experience.
          </p>
          
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={20} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me <Download size={20} />
            </a>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="geometric-shape shape-1"></div>
          <div className="geometric-shape shape-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
