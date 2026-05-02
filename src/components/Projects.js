import React from 'react';
import '../styles/projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Legacy to React Migration',
      description: 'End-to-end migration of jQuery/HTML interfaces to modern React architecture',
      technologies: ['React.js', 'Redux', 'Material UI', 'REST APIs'],
      impact: '20% reduction in bugs, 60% user satisfaction increase',
      icon: 'fa-exchange-alt'
    },
    {
      title: 'Performance Optimization Dashboard',
      description: 'Built real-time monitoring dashboard with Chart.js for enterprise security events',
      technologies: ['React.js', 'Chart.js', 'WebSocket', 'REST APIs'],
      impact: '30% improvement in page load time, Core Web Vitals optimized',
      icon: 'fa-tachometer-alt'
    },
    {
      title: 'Responsive Component Library',
      description: 'Architected scalable, reusable component library across 5+ product modules',
      technologies: ['React.js', 'Material UI', 'Bootstrap', 'Tailwind CSS'],
      impact: '50% improvement in cross-device compatibility',
      icon: 'fa-cube'
    },
    {
      title: 'Multi-Platform Responsive Design',
      description: 'Implemented adaptive layouts ensuring compatibility across all major browsers',
      technologies: ['HTML5', 'CSS3', 'SCSS', 'JavaScript (ES6+)'],
      impact: 'WCAG accessibility standards compliance, 100% device coverage',
      icon: 'fa-mobile-alt'
    },
    {
      title: 'API Integration Suite',
      description: 'Integrated 10+ third-party APIs with error handling and rate limiting',
      technologies: ['REST APIs', 'JavaScript', 'Async/Await', 'Error Handling'],
      impact: 'Seamless third-party integrations, robust error management',
      icon: 'fa-plug'
    },
    {
      title: 'Agile Team Collaboration',
      description: 'Mentored junior developers, established code review practices, and documentation',
      technologies: ['Git', 'GitHub', 'Code Review', 'Best Practices'],
      impact: 'Raised team code quality by 40%, faster onboarding',
      icon: 'fa-users'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title animate-fadeInDown">Key Projects & Achievements</h2>
        <p className="section-subtitle animate-fadeInUp">
          Delivering high-impact solutions that drive business value
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="project-icon">
                <i className={`fas ${project.icon}`}></i>
              </div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="technologies">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-badge">{tech}</span>
                ))}
              </div>

              <div className="project-impact">
                <i className="fas fa-star"></i>
                <span>{project.impact}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="hackathon-section animate-fadeInUp">
          <div className="hackathon-content">
            <div className="hackathon-icon">
              <i className="fas fa-trophy"></i>
            </div>
            <div className="hackathon-text">
              <h3>Company Hackathon Winner</h3>
              <p>Secured 2nd place by prototyping an innovative product enhancement that was later adopted into the main product roadmap</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
