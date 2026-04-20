import React from 'react';
import { ExternalLink, Code } from 'lucide-react';
import '../styles/Projects.css';

const projectsData = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with payment integration, user authentication, and an admin dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: '#',
    demo: '#',
    gradient: 'linear-gradient(135deg, #00f0ff 0%, #0055ff 100%)'
  },
  {
    title: 'Task Management App',
    description: 'A collaborative project management tool with real-time updates, drag-and-drop boards, and team analytics.',
    tags: ['Vue', 'Firebase', 'Tailwind', 'Vuex'],
    github: '#',
    demo: '#',
    gradient: 'linear-gradient(135deg, #8a2be2 0%, #00f0ff 100%)'
  },
  {
    title: 'Financial Dashboard',
    description: 'A data visualization dashboard for personal finance tracking with interactive charts and automated insights.',
    tags: ['Next.js', 'TypeScript', 'Chart.js', 'Prisma'],
    github: '#',
    demo: '#',
    gradient: 'linear-gradient(135deg, #0055ff 0%, #8a2be2 100%)'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">
          Selected <span>Works</span>
        </h2>
        
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className="project-card">
              <div 
                className="project-image" 
                style={{ background: project.gradient }}
              >
                <div className="project-overlay">
                  <a href={project.demo} className="project-link" aria-label="Live Demo">
                    <ExternalLink size={24} />
                  </a>
                  <a href={project.github} className="project-link" aria-label="Source Code">
                    <Code size={24} />
                  </a>
                </div>
              </div>
              
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
