import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { theme } from '../../theme';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="main-layout" style={{ backgroundColor: theme.colors.bg }}>
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
};