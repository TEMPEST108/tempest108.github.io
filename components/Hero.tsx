import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { ArrowDown, Github, Twitter, Linkedin, Edit3, Save, Cpu } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  const { heroText, updateHeroText, isAdmin } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [tempText, setTempText] = useState(heroText);

  const handleSave = () => {
    updateHeroText(tempText);
    setIsEditing(false);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 group/hero">
      
      {/* Admin Edit Controls */}
      {isAdmin && (
        <div className="absolute top-20 right-4 z-50">
           {isEditing ? (
             <button 
                onClick={handleSave} 
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded shadow-lg hover:bg-green-700 font-mono text-xs border border-green-400"
             >
               <Save className="w-4 h-4" /> SAVE_CHANGES
             </button>
           ) : (
             <button 
                onClick={() => { setTempText(heroText); setIsEditing(true); }}
                className="flex items-center gap-2 bg-forge-metal text-forge-neon px-4 py-2 rounded shadow-lg hover:bg-forge-metal/80 border border-forge-neon/30 font-mono text-xs opacity-50 group-hover/hero:opacity-100 transition-opacity"
             >
               <Edit3 className="w-4 h-4" /> EDIT_SECTION
             </button>
           )}
        </div>
      )}

      {/* Decorative Techno Elements */}
      <div className="absolute top-1/4 left-10 w-24 h-24 border-t-2 border-l-2 border-forge-neon/20 opacity-50 hidden md:block"></div>
      <div className="absolute bottom-1/4 right-10 w-24 h-24 border-b-2 border-r-2 border-forge-magma/20 opacity-50 hidden md:block"></div>
      
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-forge-neon/10 blur-[100px] rounded-full mix-blend-screen animate-pulse-fast pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center w-full">
        
        {/* Terminal Header */}
        <div className="inline-flex items-center gap-3 px-4 py-1 border border-forge-neon/50 bg-forge-black/80 text-forge-neon font-mono text-xs mb-8 shadow-[0_0_10px_rgba(0,243,255,0.2)] backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forge-neon opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-forge-neon"></span>
          </span>
          <span className="tracking-widest">SYSTEM ONLINE // FORGE_V.3.1</span>
        </div>

        {isEditing ? (
          <div className="space-y-4 mb-6">
            <input 
              value={tempText.title}
              onChange={(e) => setTempText({...tempText, title: e.target.value})}
              className="w-full bg-forge-black/80 border border-forge-neon text-white text-5xl font-serif text-center p-2 focus:ring-2 focus:ring-forge-neon outline-none"
              placeholder="Title"
            />
            <input 
              value={tempText.subtitle}
              onChange={(e) => setTempText({...tempText, subtitle: e.target.value})}
              className="w-full bg-forge-black/80 border border-forge-magma text-forge-magma text-xl font-mono text-center p-2 focus:ring-2 focus:ring-forge-magma outline-none"
              placeholder="Subtitle"
            />
             <textarea 
              value={tempText.description}
              onChange={(e) => setTempText({...tempText, description: e.target.value})}
              className="w-full bg-forge-black/80 border border-forge-metal text-gray-300 text-lg text-center p-2 h-32 focus:ring-2 focus:ring-forge-neon outline-none"
              placeholder="Description"
            />
          </div>
        ) : (
          <>
            <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              {heroText.title.split(' ').map((word, i) => {
                const isForge = word.toLowerCase().includes('forge');
                return (
                  <span 
                    key={i} 
                    className={`inline-block transition-all duration-300 cursor-default ${
                      isForge 
                        ? 'text-[#d64508] drop-shadow-[0_2px_1px_rgba(0,0,0,1)] hover:text-[#ff5500] hover:drop-shadow-[0_0_10px_#ff3300]' 
                        : 'hover:text-glitch'
                    }`}
                  >
                    {word}&nbsp;
                  </span>
                );
              })}
            </h1>

            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-[1px] w-12 bg-forge-magma"></div>
              <p className="text-xl md:text-2xl text-forge-magma font-mono tracking-wider uppercase">
                {heroText.subtitle}
              </p>
              <div className="h-[1px] w-12 bg-forge-magma"></div>
            </div>

            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed whitespace-pre-wrap font-sans border-l-2 border-forge-metal pl-4 md:border-none md:pl-0">
              {heroText.description}
            </p>
          </>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={onExplore}
            className="group relative px-8 py-3 bg-transparent overflow-hidden text-white font-mono font-bold tracking-wider border border-forge-magma transition-all hover:shadow-[0_0_20px_rgba(255,51,0,0.4)]"
          >
            <div className="absolute inset-0 w-0 bg-forge-magma transition-all duration-[250ms] ease-out group-hover:w-full opacity-20"></div>
            <span className="relative flex items-center gap-2">
              ENTER WORKSHOP <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform"/>
            </span>
          </button>
          
          <div className="flex items-center gap-6 px-8 py-3 border border-forge-metal bg-forge-black/80 backdrop-blur-sm shadow-lg">
            <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 transform duration-200"><Github className="w-5 h-5"/></a>
            <a href="#" className="text-gray-500 hover:text-forge-neon transition-colors hover:scale-110 transform duration-200"><Twitter className="w-5 h-5"/></a>
            <a href="#" className="text-gray-500 hover:text-blue-500 transition-colors hover:scale-110 transform duration-200"><Linkedin className="w-5 h-5"/></a>
          </div>
        </div>

      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-forge-metal">
        <Cpu className="w-8 h-8 opacity-50" />
      </div>
    </section>
  );
};