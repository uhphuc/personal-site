import React from 'react';
import type { SectionProps, Skill } from '../../styles';

const skills: Skill[] = [
  { id: 1, name: 'React', level: 95, category: 'Frontend' },
  { id: 2, name: 'Dart', level: 90, category: 'Frontend' },
  { id: 3, name: 'TypeScript', level: 90, category: 'Frontend' },
  { id: 4, name: 'JavaScript', level: 95, category: 'Frontend' },
  { id: 5, name: 'Node.js', level: 85, category: 'Backend' },
  { id: 6, name: 'Express.js', level: 80, category: 'Backend' },
  { id: 7, name: 'MongoDB', level: 75, category: 'Database' },
  { id: 8, name: 'PostgreSQL', level: 70, category: 'Database' },
  { id: 9, name: 'MySQL', level: 90, category: 'Database' },
  { id: 10, name: 'Docker', level: 70, category: 'DevOps' },
  { id: 11, name: 'Git', level: 90, category: 'Tools' },
  { id: 12, name: 'HTML/CSS', level: 95, category: 'Frontend' },
  { id: 13, name: 'UI/UX Design', level: 75, category: 'Design' }
];

const SkillsSection: React.FC<SectionProps> = ({ id }) => {
  const categories = Array.from(new Set(skills.map(skill => skill.category)));
  
  return (
    <section id={id} className="section skills-section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        
        {categories.map((category) => (
          <div key={category} className="skills-category">
            <h3 className="category-title">{category}</h3>
            <div className="skills-list">
              {skills
                .filter(skill => skill.category === category)
                .map((skill) => (
                  <div key={skill.id} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
      
      <style jsx>{`
        .skills-section {
          background-color: white;
        }
        
        .skills-category {
          margin-bottom: 3rem;
        }
        
        .category-title {
          font-size: 1.5rem;
          color: var(--secondary-color);
          margin-bottom: 1.5rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid var(--light-gray);
        }
        
        .skills-list {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        
        .skill-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .skill-info {
          display: flex;
          justify-content: space-between;
        }
        
        .skill-name {
          font-weight: 600;
          color: var(--dark-color);
        }
        
        .skill-level {
          color: var(--primary-color);
          font-weight: 600;
        }
        
        .skill-bar {
          height: 10px;
          background-color: var(--light-gray);
          border-radius: 5px;
          overflow: hidden;
        }
        
        .skill-progress {
          height: 100%;
          background: linear-gradient(90deg, var(--primary-color), var(--primary-dark));
          border-radius: 5px;
          transition: width 1.5s ease;
        }
        
        @media (min-width: 768px) {
          .skills-list {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;