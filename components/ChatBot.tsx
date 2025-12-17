import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';
import { X, Send, Bot, Loader, MessageSquare } from 'lucide-react';
import { useData } from '../contexts/DataContext';

// Custom Transparent Ember Cube SVG Component
// Wrapped in React.memo to prevent re-rendering during drag
const TransparentEmberCube = React.memo(() => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="overflow-visible w-full h-full">
    <defs>
      <filter id="ember-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
      
      <filter id="smoke-blur" x="-50%" y="-100%" width="200%" height="300%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      
      <linearGradient id="glassGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="rgba(255, 100, 0, 0.15)" />
        <stop offset="50%" stopColor="rgba(255, 50, 0, 0.05)" />
        <stop offset="100%" stopColor="rgba(255, 0, 0, 0.1)" />
      </linearGradient>
      
      <linearGradient id="borderGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fbbf24" /> {/* Amber-400 */}
        <stop offset="50%" stopColor="#f97316" /> {/* Orange-500 */}
        <stop offset="100%" stopColor="#dc2626" /> {/* Red-600 */}
      </linearGradient>
      
      <radialGradient id="nucleusGradient" cx="0.5" cy="0.5" r="0.5">
         <stop offset="0%" stopColor="#ffffff" />
         <stop offset="30%" stopColor="#fbbf24" />
         <stop offset="100%" stopColor="#dc2626" />
      </radialGradient>
    </defs>
    
    {/* Floating Animation Wrapper */}
    <g>
      <animateTransform 
        attributeName="transform" 
        type="translate" 
        values="0 5; 0 -5; 0 5" 
        dur="4s" 
        repeatCount="indefinite"
        calcMode="spline"
        keySplines="0.4 0 0.2 1; 0.4 0 0.2 1"
      />

      <g transform="translate(100, 100)">
        
        {/* === DARK ASH SMOKE TRAIL === */}
        {[...Array(8)].map((_, i) => (
           <circle 
             key={`smoke-${i}`} 
             r={10} 
             fill={i % 2 === 0 ? "#4b5563" : "#9ca3af"} /* Alternating dark ash and light ash */
             filter="url(#smoke-blur)"
             opacity="0"
           >
             {/* Fall Down */}
             <animate 
                 attributeName="cy" 
                 from="40" 
                 to="180" 
                 dur={`${2.5 + i * 0.3}s`} 
                 repeatCount="indefinite"
                 begin={`-${i * 0.8}s`} 
             />
             {/* Drift */}
             <animate 
                 attributeName="cx" 
                 values={`0; ${-20 + Math.random() * 40}; ${-20 + Math.random() * 40}`} 
                 dur={`${3 + i * 0.5}s`} 
                 repeatCount="indefinite" 
             />
             {/* Fade In/Out */}
             <animate 
                 attributeName="opacity" 
                 values="0; 0.6; 0" 
                 dur={`${2.5 + i * 0.3}s`} 
                 repeatCount="indefinite"
                 begin={`-${i * 0.8}s`} 
             />
             {/* Expand */}
             <animate 
                 attributeName="r" 
                 values="10; 35" 
                 dur={`${2.5 + i * 0.3}s`} 
                 repeatCount="indefinite"
                 begin={`-${i * 0.8}s`} 
             />
           </circle>
        ))}

        {/* === BACK FACES (Internal/Transparent view) === */}
        <path d="M0 0 L0 50" stroke="#ea580c" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 3" />
        <path d="M0 0 L-43 -25" stroke="#ea580c" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 3" />
        <path d="M0 0 L43 -25" stroke="#ea580c" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 3" />
        
        {/* === INTERNAL PARTICLES (Embers) === */}
        {[...Array(6)].map((_, i) => (
           <circle key={`ember-${i}`} r={Math.random() * 2 + 1} fill="#fb923c" filter="url(#ember-glow)">
             <animate 
                 attributeName="cy" 
                 values={`${30 + Math.random()*10}; ${-30 - Math.random()*10}`} 
                 dur={`${2 + Math.random()}s`} 
                 repeatCount="indefinite"
                 begin={`-${Math.random() * 2}s`} 
             />
             <animate 
                 attributeName="cx" 
                 values={`${(Math.random()-0.5)*30}; ${(Math.random()-0.5)*40}`} 
                 dur={`${2 + Math.random()}s`} 
                 repeatCount="indefinite" 
             />
             <animate attributeName="opacity" values="0; 1; 0" dur={`${2 + Math.random()}s`} repeatCount="indefinite" />
           </circle>
        ))}

        {/* === EMBER ATOM === */}
        <g transform="translate(0, 0)">
            {/* Nucleus */}
            <circle r="6" fill="url(#nucleusGradient)" filter="url(#ember-glow)">
                <animate attributeName="r" values="6;7;6" dur="2s" repeatCount="indefinite"/>
            </circle>
            
            {/* Orbit 1 */}
            <g transform="rotate(0)">
                <ellipse rx="24" ry="8" fill="none" stroke="#f97316" strokeWidth="0.5" opacity="0.4" />
                <circle r="2.5" fill="#fbbf24" filter="url(#ember-glow)">
                    <animateMotion dur="1.5s" repeatCount="indefinite" path="M-24 0 A 24 8 0 1 1 24 0 A 24 8 0 1 1 -24 0" />
                </circle>
            </g>

            {/* Orbit 2 */}
            <g transform="rotate(60)">
                <ellipse rx="24" ry="8" fill="none" stroke="#f97316" strokeWidth="0.5" opacity="0.4" />
                <circle r="2.5" fill="#fbbf24" filter="url(#ember-glow)">
                    <animateMotion dur="1.8s" repeatCount="indefinite" path="M-24 0 A 24 8 0 1 1 24 0 A 24 8 0 1 1 -24 0" />
                </circle>
            </g>

            {/* Orbit 3 */}
            <g transform="rotate(120)">
                <ellipse rx="24" ry="8" fill="none" stroke="#f97316" strokeWidth="0.5" opacity="0.4" />
                <circle r="2.5" fill="#fbbf24" filter="url(#ember-glow)">
                    <animateMotion dur="2.1s" repeatCount="indefinite" path="M-24 0 A 24 8 0 1 1 24 0 A 24 8 0 1 1 -24 0" />
                </circle>
            </g>
        </g>

        {/* === FRONT FACES (Glass) === */}
        {/* Top Face */}
        <path d="M0 -50 L43 -25 L0 0 L-43 -25 Z" fill="url(#glassGradient)" stroke="url(#borderGradient)" strokeWidth="2" />
        
        {/* Right Face */}
        <path d="M43 -25 L43 25 L0 50 L0 0 Z" fill="url(#glassGradient)" stroke="url(#borderGradient)" strokeWidth="2" />
        
        {/* Left Face */}
        <path d="M-43 -25 L-43 25 L0 50 L0 0 Z" fill="url(#glassGradient)" stroke="url(#borderGradient)" strokeWidth="2" />

      </g>
    </g>
  </svg>
));

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: "Greetings, Traveler. I am the Smith's Scribe. I see you've been inspecting the artifacts. How may I assist?", timestamp: new Date() }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Get data to provide context to Gemini
  const { projects, roadmap } = useData();

  // Dragging Logic
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [defaultPosition, setDefaultPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Initialize Position (Bottom Left, raised 220px)
  useEffect(() => {
    const handleResize = () => {
      // Different offsets based on screen size if needed, using generic offset for now
      const newDefault = { x: 20, y: window.innerHeight - 220 };
      setDefaultPosition(newDefault);
      // Only reset position if it hasn't been moved significantly or if it's first load
      setPosition(prev => (prev.x === 0 && prev.y === 0) ? newDefault : prev);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-return timer
  const resetIdleTimer = () => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      if (!isOpen && !isDragging) {
        setPosition(defaultPosition);
      }
    }, 4000); // 4 seconds auto-return
  };

  useEffect(() => {
    resetIdleTimer();
    return () => { if (idleTimer.current) clearTimeout(idleTimer.current); };
  }, [position, isOpen, isDragging, defaultPosition]);

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    
    // Calculate offset from current position
    dragStartPos.current = {
      x: clientX - position.x,
      y: clientY - position.y
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;

      setPosition({
        x: clientX - dragStartPos.current.x,
        y: clientY - dragStartPos.current.y
      });
      
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
        resetIdleTimer();
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleMouseMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const handleClick = (e: React.MouseEvent) => {
    // Prevent click if we dragged a significant distance?
    // For now, simpler: just open.
    if (!isDragging) handleClickOpen();
  };

  const handleClickOpen = () => {
     setIsOpen(!isOpen);
     resetIdleTimer();
  }

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    // Prepare Context String
    const projectSummary = projects.slice(0, 5).map(p => `- Artifact: ${p.title} (${p.category}) [${p.year}]: ${p.description}`).join('\n');
    const roadmapSummary = roadmap.map(r => `- Quest: ${r.title} (${r.status}) - ${r.details}`).join('\n');
    const contextData = `RECENT ARTIFACTS:\n${projectSummary}\n\nPROPHECY ROADMAP:\n${roadmapSummary}`;

    const responseText = await sendMessageToGemini(
        messages.map(m => ({ role: m.role, text: m.text })), 
        inputText,
        contextData
    );

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Draggable Trigger Button */}
      {/* We apply a transition class ONLY when NOT dragging to allow smooth auto-return */}
      <div 
        style={{ 
          transform: `translate(${position.x}px, ${position.y}px)`,
          touchAction: 'none'
        }}
        className={`fixed top-0 left-0 z-50 cursor-grab active:cursor-grabbing hover:scale-110 group ${!isDragging ? 'transition-all duration-700 ease-in-out' : ''}`}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
        onClick={handleClick}
      >
         {/* Responsive Sizing: w-24 h-24 on mobile, w-32 h-32 on tablet/desktop */}
         <div className="w-24 h-24 sm:w-32 sm:h-32 relative drop-shadow-[0_10px_10px_rgba(234,88,12,0.3)]">
            <TransparentEmberCube />
         </div>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-10 w-[90vw] sm:w-96 h-[500px] bg-forge-black/95 backdrop-blur-xl border border-forge-metal rounded-lg shadow-2xl flex flex-col z-40 animate-in slide-in-from-bottom-10">
          
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-forge-metal bg-forge-dark/50">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-forge-neon animate-pulse"></div>
              <div>
                <h3 className="text-forge-neon font-mono text-sm font-bold tracking-wider">SMITH'S_SCRIBE.EXE</h3>
                <p className="text-[10px] text-gray-500 font-mono">AI ASSISTANT // ONLINE</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-forge-metal scrollbar-track-transparent">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[85%] p-3 rounded-lg font-mono text-xs leading-relaxed
                    ${msg.role === 'user' 
                      ? 'bg-forge-metal text-white border border-gray-700' 
                      : 'bg-forge-magma/10 text-gray-200 border border-forge-magma/30 shadow-[0_0_10px_rgba(255,85,0,0.1)]'
                    }`}
                >
                  {msg.role === 'model' && (
                    <div className="flex items-center gap-2 mb-1 text-forge-magma text-[10px] font-bold uppercase border-b border-forge-magma/20 pb-1 mb-2">
                       <Bot className="w-3 h-3" /> Scribe_V3.1
                    </div>
                  )}
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-forge-magma/10 p-3 rounded-lg border border-forge-magma/30 flex items-center gap-2">
                   <Loader className="w-4 h-4 text-forge-magma animate-spin" />
                   <span className="text-forge-magma text-xs font-mono animate-pulse">Consulting the Archives...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-forge-metal bg-forge-black">
            <div className="flex gap-2">
              <input 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask the scribe..."
                className="flex-grow bg-forge-dark border border-gray-800 rounded px-3 py-2 text-sm text-white font-mono focus:border-forge-neon focus:outline-none placeholder-gray-600"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !inputText.trim()}
                className="bg-forge-neon/10 text-forge-neon border border-forge-neon/50 p-2 rounded hover:bg-forge-neon hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
