import React, { useState } from 'react';
import type { MenuItem } from '../../styles';
import { scrollToSection } from '../../utils/scrollToSection';
import useScrollSpy from '../../hooks/useScrollSpy';


const menuItems: MenuItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' }
];

const NavMenu: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useScrollSpy(menuItems.map(item => item.id));

  const handleMenuClick = (sectionId: string) => {
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="nav-menu">
        <ul className="nav-list">
          {menuItems.map((item) => (
            <li key={item.id} className="nav-item">
              <button
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => handleMenuClick(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <button 
        className="mobile-menu-btn"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => handleMenuClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        .nav-menu {
          display: none;
        }
        
        .mobile-menu-btn {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          width: 30px;
          height: 21px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          z-index: 1001;
        }
        
        .mobile-menu-btn span {
          display: block;
          height: 3px;
          width: 100%;
          background-color: var(--secondary-color);
          border-radius: 3px;
          transition: var(--transition);
        }
        
        .mobile-menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background-color: rgba(0, 0, 0, 0.9);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 999;
        }
        
        .mobile-menu {
          display: flex;
          flex-direction: column;
          gap: 20px;
          align-items: center;
        }
        
        .mobile-nav-link {
          background: none;
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
          padding: 10px 20px;
          transition: var(--transition);
        }
        
        .mobile-nav-link:hover,
        .mobile-nav-link.active {
          color: var(--primary-color);
        }
        
        @media (min-width: 768px) {
          .nav-menu {
            display: block;
          }
          
          .mobile-menu-btn,
          .mobile-menu-overlay {
            display: none;
          }
          
          .nav-list {
            display: flex;
            gap: 2rem;
            list-style: none;
          }
          
          .nav-link {
            background: none;
            border: none;
            color: var(--dark-color);
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            padding: 5px 0;
            position: relative;
            transition: var(--transition);
          }
          
          .nav-link::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background-color: var(--primary-color);
            transition: width 0.3s ease;
          }
          
          .nav-link:hover::after,
          .nav-link.active::after {
            width: 100%;
          }
          
          .nav-link:hover,
          .nav-link.active {
            color: var(--primary-color);
          }
        }
      `}</style>
    </>
  );
};

export default NavMenu;