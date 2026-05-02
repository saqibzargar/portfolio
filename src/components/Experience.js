import React from 'react';
import '../styles/experience.css';

const Experience = () => {
  const experiences = [
    {
      role: 'Senior Front-End Developer',
      company: 'SEQURETEK',
      period: 'December 2021 - Present',
      location: 'Mumbai, Maharashtra',
      achievements: [
        'Architected scalable, reusable component libraries using Material UI, Bootstrap, and Tailwind CSS',
        'Optimized front-end performance via lazy loading, code-splitting, and bundle refactoring (30% improvement)',
        'Spearheaded end-to-end migration of legacy jQuery/HTML interfaces to React.js',
        'Integrated 10+ third-party REST APIs and built Chart.js dashboards for real-time monitoring',
        'Mentored junior developers through code reviews and best-practice documentation'
      ],
      type: 'current'
    },
    {
      role: "Intern",
      company: "Exhalt Systems",
      period: "December 2020 - September 2021",
      location: "Sopore, Jammu and Kashmir",
      achievements: [
        "Built a solid foundation in modern web development concepts, methodologies, and industry best practices.",
        "Designed and developed dynamic, user-friendly web applications by seamlessly integrating HTML, CSS, and JavaScript.",
        "Implemented advanced responsive design strategies using media queries to ensure optimal performance across diverse devices and screen resolutions.",
        "Utilized Git for version control and collaborated effectively with the development team to maintain a structured and efficient workflow."
      ],
      type: "previous"
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title animate-fadeInDown">Professional Experience</h2>
        <p className="section-subtitle animate-fadeInUp">
          4+ years of delivering high-quality frontend solutions
        </p>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item animate-fadeInUp" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="experience-header">
                  <div>
                    <h3>{exp.role}</h3>
                    <p className="company">{exp.company}</p>
                  </div>
                  <div className="period">
                    <span className="badge">{exp.period}</span>
                    <span className="location"><i className="fas fa-map-marker-alt"></i> {exp.location}</span>
                  </div>
                </div>

                <ul className="achievements">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx}>
                      <span className="checkmark"><i className="fas fa-check"></i></span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="stats-section animate-fadeInUp">
          <div className="stat-card">
            <div className="stat-number">4+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">10+</div>
            <div className="stat-label">REST APIs Integrated</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">5+</div>
            <div className="stat-label">Product Modules</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">60%</div>
            <div className="stat-label">User Satisfaction Increase</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
