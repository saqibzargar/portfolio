import React, { useState } from 'react';
import '../styles/header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <header className="header animate-fadeInDown">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>SJ</h1>
            <span>Saqib Javid</span>
          </div>
          
          <nav className={`nav ${menuOpen ? 'active' : ''}`}>
            <a onClick={() => scrollToSection('home')} className="nav-link">Home</a>
            {/* <a onClick={() => scrollToSection('about')} className="nav-link">About</a> */}
            <a onClick={() => scrollToSection('skills')} className="nav-link">Skills</a>
            <a onClick={() => scrollToSection('experience')} className="nav-link">Experience</a>
            <a onClick={() => scrollToSection('projects')} className="nav-link">Projects</a>
            <a onClick={() => scrollToSection('contact')} className="nav-link">Contact</a>
          </nav>

          <button 
            className={`menu-toggle ${menuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
