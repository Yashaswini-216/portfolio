import React from 'react';
import { Terminal, Code, Cpu } from 'lucide-react';
import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">
          About <span>Me</span>
        </h2>
        
        <div className="about-grid">
          <div className="about-content">
            <p className="about-text">
              I'm a passionate Software Engineer focused on building robust and scalable web applications. 
              My journey in tech started with a curiosity for how things work, and evolved into a career 
              where I craft digital solutions that impact real users.
            </p>
            <p className="about-text">
              I thrive in dynamic environments and love collaborating with talented individuals to solve complex problems. 
              When I'm not writing code, I'm exploring new technologies, contributing to open-source, or designing modern user interfaces.
            </p>
            
            <div className="stats-container">
              <div className="stat-item">
                <h3 className="stat-number text-gradient">3+</h3>
                <p className="stat-label">Years of Experience</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number text-gradient">15+</h3>
                <p className="stat-label">Projects Completed</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number text-gradient">100%</h3>
                <p className="stat-label">Client Satisfaction</p>
              </div>
            </div>
          </div>
          
          <div className="about-cards">
            <div className="about-card">
              <div className="card-icon"><Code size={24} color="var(--accent-cyan)" /></div>
              <h3>Frontend Development</h3>
              <p>Creating responsive, accessible, and highly interactive user interfaces using React, Vue, and modern CSS.</p>
            </div>
            
            <div className="about-card">
              <div className="card-icon"><Terminal size={24} color="var(--accent-purple)" /></div>
              <h3>Backend Systems</h3>
              <p>Building secure and scalable APIs with Node.js, Express, and modern databases.</p>
            </div>
            
            <div className="about-card">
              <div className="card-icon"><Cpu size={24} color="var(--accent-blue)" /></div>
              <h3>Architecture</h3>
              <p>Designing system architectures optimized for performance, scalability, and maintainability.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
