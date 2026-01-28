import React from 'react';
import type { SectionProps } from '../../styles';

const HeroSection: React.FC<SectionProps> = ({ id }) => {
  return (
    <section id={id} className="section hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h2 className="hero-subtitle">Hello, My name is</h2>
            <h1 className="hero-title">Ung Huynh Phuc</h1>
            <h2 className="hero-role">Software Developer</h2>
            <p className="hero-description">
              I am a Software developer and systems architect
              with a experience designing, coding, and testing complex systems, and I'm 
              proficient in C, Java, Python, JavaScript, TypeScript, and Kotlin.
            </p>
            <div className="hero-buttons">
              <button className="btn" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Contact Me
              </button>
              <a href="#projects" className="btn btn-outline">
                View My Projects 
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-image-container">
              <img 
                src="profile.png" 
                alt="Ung Huynh Phuc" 
                className="profile-image"
              />
              <div className="image-border"></div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .hero-section {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding-top: calc(var(--header-height) + 50px);
        }
        
        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 3rem;
          align-items: center;
        }
        
        .hero-text {
          text-align: center;
          max-width: 800px;
        }
        
        .hero-subtitle {
          font-size: 1.2rem;
          color: var(--primary-color);
          margin-bottom: 1rem;
          animation: fadeIn 0.8s ease;
        }
        
        .hero-title {
          font-size: 3.5rem;
          color: var(--secondary-color);
          margin-bottom: 0.5rem;
          animation: fadeIn 1s ease;
        }
        
        .hero-role {
          font-size: 1.8rem;
          color: var(--gray-color);
          margin-bottom: 1.5rem;
          animation: fadeIn 1.2s ease;
        }
        
        .hero-description {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--dark-color);
          margin-bottom: 2.5rem;
          animation: fadeIn 1.4s ease;
        }
        
        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          animation: fadeIn 1.6s ease;
        }
        
        .btn-outline {
          background-color: transparent;
          border: 2px solid var(--primary-color);
          color: var(--primary-color);
        }
        
        .btn-outline:hover {
          background-color: var(--primary-color);
          color: white;
        }
        
        .profile-image-container {
          position: relative;
          width: 300px;
          height: 300px;
          animation: fadeIn 2s ease;
        }
        
        .profile-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          position: relative;
          z-index: 2;
          border: 8px solid white;
          box-shadow: var(--shadow-lg);
        }
        
        .image-border {
          position: absolute;
          top: -15px;
          left: -15px;
          right: -15px;
          bottom: -15px;
          border-radius: 50%;
          background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
          z-index: 1;
        }
        
        @media (min-width: 992px) {
          .hero-content {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
          }
          
          .hero-text {
            text-align: left;
            flex: 1;
          }
          
          .hero-buttons {
            justify-content: flex-start;
          }
          
          .hero-image {
            flex: 0 0 350px;
          }
          
          .profile-image-container {
            width: 350px;
            height: 350px;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;