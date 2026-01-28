import React, { type ReactNode } from 'react';
import Header from '../header/header';
import ScrollToTop from '../../ui/scrollToTop';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <main className="main-content">
        {children}
      </main>
      <ScrollToTop />
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Uhp. All rights reserved.</p>
        </div>
      </footer>
      
      <style jsx>{`
        .main-content {
          margin-top: var(--header-height);
        }
        
        .footer {
          background-color: var(--secondary-color);
          color: white;
          padding: 2rem 0;
          text-align: center;
        }
      `}</style>
    </>
  );
};

export default MainLayout;