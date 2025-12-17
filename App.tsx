
import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Roadmap } from './components/Roadmap';
import { HireMe } from './components/HireMe';
import { ChatBot } from './components/ChatBot';
import { Blog } from './components/Blog';
import { Footer } from './components/Footer';
import { DataProvider } from './contexts/DataContext';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('home');

  const navigateTo = (pageId: string) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <DataProvider>
      <div className="min-h-screen bg-forge-black text-gray-200 selection:bg-forge-neon selection:text-black font-sans flex flex-col relative overflow-x-hidden">
        
        {/* Global Tech Grid Background */}
        <div className="fixed inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#151520_1px,transparent_1px),linear-gradient(to_bottom,#151520_1px,transparent_1px)] bg-[size:40px_40px] opacity-30"></div>
        
        {/* Scanlines Overlay */}
        <div className="scanlines"></div>

        <Navigation activeSection={activePage} setActiveSection={navigateTo} />

        {/* Padding added to bottom to account for floating nav */}
        <main className="flex-grow pb-32 relative z-10">
          {activePage === 'home' && (
            <div className="animate-in fade-in duration-500">
              <Hero onExplore={() => navigateTo('portfolio')} />
            </div>
          )}

          {activePage === 'portfolio' && (
            <div className="bg-gradient-to-b from-forge-black to-forge-dark min-h-[calc(100vh-64px)] animate-in slide-in-from-right-4 duration-500">
              <Portfolio />
            </div>
          )}

          {activePage === 'roadmap' && (
            <div className="bg-forge-dark min-h-[calc(100vh-64px)] animate-in slide-in-from-right-4 duration-500">
              <Roadmap />
            </div>
          )}
          
          {activePage === 'blog' && (
            <div className="bg-forge-black min-h-[calc(100vh-64px)] animate-in slide-in-from-right-4 duration-500">
              <Blog />
            </div>
          )}

          {activePage === 'services' && (
            <div className="bg-gradient-to-b from-forge-dark to-forge-black min-h-[calc(100vh-64px)] animate-in slide-in-from-right-4 duration-500">
              <HireMe />
            </div>
          )}
        </main>

        <ChatBot />
        <Footer />
        
        {/* Vignette */}
        <div className="fixed inset-0 pointer-events-none z-20 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]"></div>
      </div>
    </DataProvider>
  );
};

export default App;
