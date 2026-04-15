import React from 'react';
import type { SectionProps, Project } from '../../styles';

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Voting Server',
    description: 'Engineered a secure and scalable backend for an online voting system, leveraging Homomorphic Encryption to preserve vote privacy and integrity. Designed RESTful APIs and real-time communication using WebSockets for efficient vote handling.',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Socket.io'],
    link: 'https://github.com/uhphuc/Evoting_server'
  },
  {
    id: 2,
    title: 'E-Voting Flutter App',
    description: 'Developed a cross-platform mobile application enabling secure voting, session management, and real-time updates, delivering a seamless user experience for the E-Voting system.',
    technologies: ['Flutter', 'Dart', 'WebSockets', 'REST API'],
    link: 'https://github.com/uhphuc/E_voting_mobile_app'
  },
  {
    id: 3,
    title: 'CRM System',
    description: 'Designed and implemented a full-stack CRM system to manage customers, deals, and activities, improving data organization and supporting sales workflow optimization.',
    technologies: ['React', 'JavaScript', 'Node.js', 'MySQL', 'Tailwind CSS'],
    link: 'https://github.com/uhphuc/crm_ism'
  },
  {
    id: 4,
    title: 'E-Commerce Platform',
    description: 'Built a full-featured e-commerce platform with authentication, product management, shopping cart, and order processing, focusing on performance and responsive UI design.',
    technologies: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'MySQL', 'Tailwind CSS'],
    link: 'https://github.com/MrT2008/Ecommercial_Platform'
  },
  {
    id: 5,
    title: 'Learning Management System',
    description: 'Developed a learning management system supporting course delivery, assessments, and progress tracking, enhancing the online learning experience.',
    technologies: ['JSP', 'HTML', 'JavaScript', 'Node.js', 'MongoDB', 'Bootstrap'],
    link: 'https://github.com/thientr18/Veducat'
  },
  {
    id: 6,
    title: 'Pokemon Battle Game',
    description: 'Implemented a terminal-based multiplayer game with turn-based mechanics, utilizing UDP/TCP protocols for real-time communication and synchronization.',
    technologies: ['Golang', 'UDP', 'TCP/IP', 'Crawler'],
    link: 'https://github.com/uhphuc/PokemonUDPGolang'
  },
  {
    id: 7,
    title: 'Pacman Game',
    description: 'Recreated the Pacman game with AI-driven ghost behavior using pathfinding algorithms (BFS, DFS, Flood Fill), demonstrating problem-solving and algorithmic design skills.',
    technologies: ['Java', 'Floodfill Algorithm', 'BFS', 'DFS'],
    link: 'https://github.com/uhphuc/PacmanV'
  }
];
const ProjectsSection: React.FC<SectionProps> = ({ id }) => {
  return (
    <section id={id} className="section projects-section">
      <div className="container">
        <h2 className="section-title text-center">Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="technology-tag">{tech}</span>
                  ))}
                </div>
                {project.link && (
                  <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                    More Details →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        .projects-section {
          background-color: var(--light-gray);
        }
        
        .projects-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        
        .project-card {
          background-color: white;
          border-radius: var(--border-radius);
          overflow: hidden;
          box-shadow: var(--shadow);
          transition: var(--transition);
        }
        
        .project-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-lg);
        }
        
        .project-content {
          padding: 2rem;
        }
        
        .project-title {
          font-size: 1.5rem;
          color: var(--secondary-color);
          margin-bottom: 1rem;
        }
        
        .project-description {
          color: #555;
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }
        
        .project-technologies {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        
        .technology-tag {
          background-color: rgba(52, 152, 219, 0.1);
          color: var(--primary-color);
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
        }
        
        .project-link {
          display: inline-block;
          color: var(--primary-color);
          text-decoration: none;
          font-weight: 600;
          transition: var(--transition);
        }
        
        .project-link:hover {
          color: var(--primary-dark);
        }
        
        @media (min-width: 768px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (min-width: 992px) {
          .projects-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
};

export default ProjectsSection;