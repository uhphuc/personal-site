import React from 'react';
import type { SectionProps } from '../../styles';

const AboutSection: React.FC<SectionProps> = ({ id }) => {
  return (
    <section id={id} className="section about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Personal</h3>
            <p>
              I am a software developer with hands-on experience in web, 
              mobile, and backend systems. My interests include system design, 
              cybersecurity, and building real-world applications that solve 
              practical problems.
            </p>
            <p>
              I enjoy working with modern frameworks, learning new technologies, 
              and improving code quality through best practices and clear architecture.
            </p>
            
            <div className="about-details">
              <div className="detail-item">
                <h4>Email</h4>
                <p>uhphuc.it.611@gmail.com</p>
              </div>
              <div className="detail-item">
                <h4>Location</h4>
                <p>Ho Chi Minh City, Vietnam</p>
              </div>
              <div className="detail-item">
                <h4>Specialization</h4>
                <p>Software Development,</p>
                <p>Cybersecurity</p>
              </div>
            </div>
          </div>
          
          <div className="about-stats">
            <div className="stat-item">
              <h3>70+</h3>
              <p>GPA</p>
            </div>
            <div className="stat-item">
              <h3>10+</h3>
              <p>Projects completed</p>
            </div>
            <div className="stat-item">
              <h3>10+</h3>
              <p>Technologies Proficient</p>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .about-section {
          background-color: var(--light-gray);
        }
        
        .about-content {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }
        
        .about-text h3 {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          color: var(--secondary-color);
        }
        
        .about-text p {
          margin-bottom: 1.5rem;
          line-height: 1.8;
          color: #555;
        }
        
        .about-details {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }
        
        .detail-item h4 {
          color: var(--primary-color);
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }
        
        .detail-item p {
          color: var(--dark-color);
          margin: 0;
        }
        
        .about-stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }
        
        .stat-item {
          text-align: center;
          padding: 2rem 1rem;
          background-color: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow);
          transition: var(--transition);
        }
        
        .stat-item:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-lg);
        }
        
        .stat-item h3 {
          font-size: 2.5rem;
          color: var(--primary-color);
          margin-bottom: 0.5rem;
        }
        
        .stat-item p {
          color: var(--gray-color);
          font-weight: 500;
        }
        
        @media (min-width: 768px) {
          .about-stats {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        
        @media (min-width: 992px) {
          .about-content {
            flex-direction: row;
            gap: 5rem;
          }
          
          .about-text {
            flex: 2;
          }
          
          .about-stats {
            flex: 1;
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;