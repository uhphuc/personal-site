import React from 'react';
import type { SectionProps, Experience } from '../../styles';

const experiences: Experience[] = [
  {
    id: 1,
    company: 'E-Voting Project',
    position: 'Full-Stack Developer',
    period: '6/2025 - Present',
    description: 'Develop a comprehensive mobile and web application for secure electronic voting using homomorphic encryption. Implement both frontend and backend functionalities with a focus on security and user experience.'
  },
  {
    id: 2,
    company: 'In E-Commercial Project',
    position: 'Frontend Developer and Leader',
    period: '1/2025 - 5/2025',
    description: 'Design and develop the user interface for the e-commerce website using React and TypeScript. Lead a team of 4 developers to ensure timely delivery and code quality.'
  },
  {
    id: 3,
    company: 'BrainLife Company',
    position: 'Tester Part-time',
    period: '7/2025',
    description: 'Collected data and reported bugs, provided feedback on the usability of devices. Collaborated with the development team to ensure high-quality releases.'
  }
];

const ExperienceSection: React.FC<SectionProps> = ({ id }) => {
  return (
    <section id={id} className="section experience-section">
      <div className="container">
        <h2 className="section-title">Experiences</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>{exp.position}</h3>
                  <span className="company">{exp.company}</span>
                  <span className="period">{exp.period}</span>
                </div>
                <p className="timeline-description">{exp.description}</p>
              </div>
              <div className="timeline-marker">
                <div className="marker"></div>
                {index < experiences.length - 1 && <div className="timeline-line"></div>}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        .experience-section {
          background-color: white;
        }
        
        .timeline {
          position: relative;
          padding-left: 30px;
        }
        
        .timeline-item {
          position: relative;
          margin-bottom: 3rem;
        }
        
        .timeline-content {
          background-color: var(--light-gray);
          padding: 2rem;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow);
          transition: var(--transition);
        }
        
        .timeline-content:hover {
          transform: translateX(10px);
          box-shadow: var(--shadow-lg);
        }
        
        .timeline-header {
          margin-bottom: 1rem;
        }
        
        .timeline-header h3 {
          color: var(--primary-color);
          font-size: 1.3rem;
          margin-bottom: 0.5rem;
        }
        
        .company {
          display: inline-block;
          background-color: var(--primary-color);
          color: white;
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          font-size: 0.9rem;
          margin-right: 1rem;
        }
        
        .period {
          color: var(--gray-color);
          font-weight: 500;
        }
        
        .timeline-description {
          line-height: 1.7;
          color: #555;
        }
        
        .timeline-marker {
          position: absolute;
          left: -30px;
          top: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .marker {
          width: 20px;
          height: 20px;
          background-color: var(--primary-color);
          border-radius: 50%;
          border: 4px solid white;
          box-shadow: 0 0 0 4px var(--primary-color);
          z-index: 2;
        }
        
        .timeline-line {
          flex-grow: 1;
          width: 3px;
          background-color: var(--primary-color);
          margin-top: 5px;
        }
        
        @media (min-width: 768px) {
          .timeline {
            padding-left: 0;
          }
          
          .timeline-item {
            display: flex;
            align-items: flex-start;
          }
          
          .timeline-content {
            width: calc(100% - 40px);
            margin-left: 40px;
          }
          
          .timeline-marker {
            position: relative;
            left: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default ExperienceSection;