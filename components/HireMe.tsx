
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Check, Mail, Plus, Edit, Trash2, X, Terminal, Eye, EyeOff } from 'lucide-react';
import { Service } from '../types';

export const HireMe: React.FC = () => {
  const { services, addService, updateService, deleteService, isAdmin } = useData();
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);

  const visibleServices = isAdmin ? services : services.filter(s => !s.hidden);

  const handleSave = () => {
    if (!editingService) return;
    const feats = typeof editingService.features === 'string' 
      ? (editingService.features as string).split('|').map(f => f.trim()) 
      : editingService.features || [];

    if (editingService.id) {
      updateService(editingService.id, { ...editingService, features: feats } as Service);
    } else {
      addService({ ...editingService, id: Date.now().toString(), features: feats, hidden: false } as Service);
    }
    setEditingService(null);
  };

  const toggleHidden = (service: Service) => {
    updateService(service.id, { ...service, hidden: !service.hidden });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-forge-metal/50 relative">
      
      {/* Service Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="bg-forge-dark border-2 border-forge-magma p-6 w-full max-w-md shadow-[0_0_50px_rgba(255,51,0,0.3)]">
            <h3 className="text-xl font-mono text-forge-magma mb-4 tracking-widest">CONFIGURE_BOUNTY</h3>
            <div className="space-y-4">
              <input 
                placeholder="Service Title" 
                className="w-full bg-forge-black p-3 border border-gray-700 text-white focus:border-forge-magma focus:outline-none"
                value={editingService.title || ''}
                onChange={e => setEditingService({...editingService, title: e.target.value})}
              />
              <textarea 
                placeholder="Description" 
                className="w-full bg-forge-black p-3 border border-gray-700 text-white h-24 focus:border-forge-magma focus:outline-none"
                value={editingService.description || ''}
                onChange={e => setEditingService({...editingService, description: e.target.value})}
              />
              <input 
                placeholder="Price Range" 
                className="w-full bg-forge-black p-3 border border-gray-700 text-white focus:border-forge-magma focus:outline-none"
                value={editingService.priceRange || ''}
                onChange={e => setEditingService({...editingService, priceRange: e.target.value})}
              />
              <textarea 
                placeholder="Features (separate with | symbol)" 
                className="w-full bg-forge-black p-3 border border-gray-700 text-white h-24 focus:border-forge-magma focus:outline-none"
                value={Array.isArray(editingService.features) ? editingService.features.join(' | ') : editingService.features || ''}
                onChange={e => setEditingService({...editingService, features: e.target.value as any})}
              />
              <div className="flex justify-end gap-3 mt-4">
                <button onClick={() => setEditingService(null)} className="px-4 py-2 text-gray-500 hover:text-white transition-colors font-mono">CANCEL</button>
                <button onClick={handleSave} className="px-6 py-2 bg-forge-magma text-white font-mono font-bold hover:bg-orange-600 transition-colors">SAVE_DATA</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="text-center mb-16 relative">
        <div className="inline-block border border-forge-magma/30 bg-forge-magma/10 px-4 py-1 rounded-full mb-4">
           <span className="text-forge-magma font-mono text-xs tracking-widest">OPEN FOR CONTRACTS</span>
        </div>
        <h2 className="text-4xl font-serif font-bold text-white mb-4">Commission the Forge</h2>
        <p className="text-gray-400 max-w-2xl mx-auto font-sans text-lg">
          Whether you need a single artifact or an entire cyber-kingdom, my anvil is ready. 
          Select a service tier below.
        </p>
        {isAdmin && (
          <button 
            onClick={() => setEditingService({ features: [] })}
            className="absolute right-0 top-0 flex items-center gap-2 bg-forge-magma text-white px-3 py-1 text-xs font-mono hover:bg-orange-600 transition-colors"
          >
            <Plus className="w-4 h-4" /> ADD_TIER
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {visibleServices.map((service, idx) => (
          <div 
            key={service.id}
            className={`relative p-8 border transition-all duration-300 group flex flex-col ${service.hidden ? 'opacity-50 grayscale' : ''}
              ${idx === 1 
                ? 'bg-forge-metal/40 border-forge-magma shadow-[0_0_30px_rgba(255,51,0,0.15)] scale-105 z-10' 
                : 'bg-forge-black/80 border-gray-800 hover:border-forge-neon/50'
              }`}
          >
            {isAdmin && (
              <div className="absolute top-2 right-2 flex gap-2 z-20">
                <button onClick={() => setEditingService(service)} className="text-blue-400 bg-black/80 p-1.5 rounded hover:text-white transition-colors"><Edit className="w-3 h-3"/></button>
                <button onClick={() => toggleHidden(service)} className={`bg-black/80 p-1.5 rounded hover:text-white transition-colors ${service.hidden ? 'text-yellow-500' : 'text-gray-400'}`}>{service.hidden ? <EyeOff className="w-3 h-3"/> : <Eye className="w-3 h-3"/>}</button>
                <button onClick={() => deleteService(service.id)} className="text-red-400 bg-black/80 p-1.5 rounded hover:text-white transition-colors"><Trash2 className="w-3 h-3"/></button>
              </div>
            )}

            {idx === 1 && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-forge-magma text-white text-[10px] font-mono px-4 py-1 uppercase tracking-widest shadow-lg">
                Recommended
              </div>
            )}

            <div className="mb-6 flex-grow">
              <h3 className="text-xl font-bold text-white mb-2 font-mono group-hover:text-forge-neon transition-colors">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
            </div>

            <div className="text-3xl font-mono text-forge-neon mb-8 border-b border-gray-800 pb-4 group-hover:border-gray-600 transition-colors">
              {service.priceRange}
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {service.features.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-forge-magma mt-0.5 flex-shrink-0" />
                  <span className="font-mono text-xs">{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 font-mono text-sm font-bold tracking-widest transition-all
              ${idx === 1 
                ? 'bg-forge-magma text-white hover:bg-orange-600 hover:shadow-[0_0_20px_rgba(255,51,0,0.4)]' 
                : 'bg-transparent text-gray-400 border border-gray-700 hover:border-forge-neon hover:text-forge-neon hover:bg-forge-neon/5'
              }`}>
              INITIATE_CONTRACT
            </button>
            
            {/* Hover Glint */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </div>
        ))}
      </div>

      <div className="relative bg-gradient-to-r from-forge-dark via-forge-metal to-forge-dark border-y border-forge-neon/20 py-16 px-4 text-center overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        
        <div className="relative z-10">
          <div className="inline-block p-4 rounded-full bg-forge-black border border-forge-neon mb-6">
            <Mail className="w-8 h-8 text-forge-neon animate-pulse-fast" />
          </div>
          <h3 className="text-3xl font-serif text-white mb-3">Secure Uplink Available</h3>
          <p className="text-gray-400 mb-8 font-mono text-sm">Send encrypted specifications directly to my terminal.</p>
          <a href="mailto:forge@example.com" className="inline-flex items-center gap-2 text-forge-magma hover:text-white font-mono text-xl transition-colors border-b-2 border-forge-magma hover:border-white pb-1">
            <Terminal className="w-5 h-5" />
            forge@master-engineer.com
          </a>
        </div>
      </div>
    </div>
  );
};
