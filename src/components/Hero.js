import React from 'react';
import '../styles/hero.css';

const Hero = () => {
  const downloadResume = () => {
    // alert('Resume download link would go here');
    const link = document.createElement('a');
    link.href = '/files/resume.pdf';
    link.download = 'saqib javid resume.pdf'; // custom name
    link.click();
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text animate-fadeInLeft">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Saqib Javid Zargar</span>
            </h1>
            <p className="hero-subtitle">React.js Specialist | Frontend Developer</p>
            <p className="hero-description">
              Building responsive, scalable web applications with React, Redux, and modern JavaScript.
              Passionate about performance optimization and user experience.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={downloadResume}>
                Download Resume
              </button>
              <button className="btn btn-secondary" onClick={() => {
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
              }}>
                Get in Touch
              </button>
            </div>
            <div className="hero-social">
              <a href="https://www.linkedin.com/in/saqib-javid-zargar/" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://github.com/saqibzargar/" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-github"></i>
              </a>
              <a href="mailto:saqibjavidzargar@gmail.com" className="social-link">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
          <div className="hero-image animate-fadeInRight">
            <div className="image-wrapper animate-float">
              <div className="image-placeholder">
                <i className="fas fa-code"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
