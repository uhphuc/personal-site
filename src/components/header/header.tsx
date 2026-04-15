import React from 'react';
import NavMenu from './NavMenu';
import '../../styles/global.css';
import 'styled-jsx'

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <a href="http://uhphuc.site" 
               rel="noopener noreferrer"
               className='link_homepage'
               >
              <h1>uhphuc<span className="logo-dot">.</span>site</h1>
            </a>
          </div>
          <NavMenu />
        </div>
      </div>
      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          background-color: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: var(--shadow);
          z-index: 1000;
          height: var(--header-height);
          display: flex;
          align-items: center;
        }
        
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo h1 {
          font-size: 1.8rem;
          color: var(--secondary-color);
          font-weight: 700;
        }
        
        .logo-dot {
          color: var(--primary-color);
        }
      `}</style>
    </header>
  );
};

export default Header;