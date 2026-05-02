import React from 'react';
import '../styles/skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['React.js', 'Redux', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SCSS', 'TypeScript'],
      icon: 'fa-code'
    },
    {
      category: 'UI/UX & Styling',
      skills: ['Material UI', 'Bootstrap', 'Tailwind CSS', 'Responsive Design', 'Chart.js'],
      icon: 'fa-palette'
    },
    {
      category: 'Tools & Methods',
      skills: ['Git', 'GitHub', 'Webpack', 'Babel', 'npm', 'REST APIs', 'Agile/Scrum', 'CI/CD'],
      icon: 'fa-tools'
    },
    {
      category: 'Exposure',
      skills: ['Next.js', 'Jest', 'Node.js', 'GraphQL', 'WebSocket'],
      icon: 'fa-rocket'
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title animate-fadeInDown">Skills & Expertise</h2>
        <p className="section-subtitle animate-fadeInUp">
          A comprehensive toolkit for building modern web applications
        </p>
        
        <div className="skills-grid">
          {skillCategories.map((cat, index) => (
            <div key={index} className="skill-card animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="skill-icon">
                <i className={`fas ${cat.icon}`}></i>
              </div>
              <h3>{cat.category}</h3>
              <div className="skills-list">
                {cat.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="proficiency-section animate-fadeInUp">
          <h3>Technical Proficiency</h3>
          <div className="proficiency-bars">
            {[
              { name: 'React.js', level: 95 },
              { name: 'JavaScript (ES6+)', level: 92 },
              { name: 'State Management (Redux)', level: 90 },
              { name: 'CSS/Responsive Design', level: 90 },
              { name: 'REST API Integration', level: 88 },
              { name: 'Performance Optimization', level: 85 }
            ].map((item, idx) => (
              <div key={idx} className="proficiency-item">
                <div className="proficiency-header">
                  <span className="proficiency-name">{item.name}</span>
                  <span className="proficiency-value">{item.level}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${item.level}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
