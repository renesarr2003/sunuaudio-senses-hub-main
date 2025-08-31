import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  language: 'fr' | 'wo';
  onLanguageChange: (lang: 'fr' | 'wo') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, language, onLanguageChange }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header language={language} onLanguageChange={onLanguageChange} />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout; 