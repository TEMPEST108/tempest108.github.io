
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Plus, Trash2, Edit, Settings, Sliders, Eye, EyeOff } from 'lucide-react';
import { RoadmapItem } from '../types';

export const Roadmap: React.FC = () => {
  const { 
    roadmap, addRoadmapItem, updateRoadmapItem, deleteRoadmapItem,
    skillStats, updateSkillStats,
    isAdmin 
  } = useData();

  const [editItem, setEditItem] = useState<Partial<RoadmapItem> | null>(null);
  const [selectedStatIndex, setSelectedStatIndex] = useState<number | null>(null);

  const visibleRoadmap = isAdmin ? roadmap : roadmap.filter(i => !i.hidden);

  const handleSaveRoadmap = () => {
    if (!editItem) return;
    if (editItem.id) {
      updateRoadmapItem(editItem.id, editItem as RoadmapItem);
    } else {
      addRoadmapItem({ ...editItem, id: Date.now().toString(), hidden: false } as RoadmapItem);
    }
    setEditItem(null);
  };

  const toggleHidden = (item: RoadmapItem) => {
    updateRoadmapItem(item.id, { ...item, hidden: !item.hidden });
  };

  const updateStatValue = (index: number, val: number) => {
    // Create new array with NEW object for the updated item to ensure immutability
    const newStats = skillStats.map((stat, i) => 
      i === index ? { ...stat, value: val } : stat
    );
    updateSkillStats(newStats);
  };

  const updateStatName = (index: number, newName: string) => {
    // Create new array with NEW object for the updated item
    const newStats = skillStats.map((stat, i) => 
      i === index ? { ...stat, name: newName } : stat
    );
    updateSkillStats(newStats);
  };

  const addStat = () => {
    const newStats = [...skillStats, { name: 'NEW_SYS', value: 50, fullMark: 100 }];
    updateSkillStats(newStats);
    // Select the new item
    setSelectedStatIndex(newStats.length - 1);
  };

  const handleDeleteSelected = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (selectedStatIndex === null) return;
    
    // Use setTimeout to ensure the event loop clears before blocking with alert/confirm
    // This often fixes issues where the UI hasn't fully updated or event propagation is interfering
    setTimeout(() => {
        if (window.confirm('Terminate this system process?')) {
            const newStats = skillStats.filter((_, i) => i !== selectedStatIndex);
            updateSkillStats(newStats);
            setSelectedStatIndex(null);
        }
    }, 10);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* Roadmap Form Modal */}
      {editItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-forge-dark border border-forge-neon p-6 w-full max-w-md rounded shadow-2xl">
            <h3 className="text-xl font-mono text-forge-neon mb-4">UPDATE_PROPHECY</h3>
            <div className="space-y-3">
              <input 
                placeholder="Phase (e.g. Phase I)" 
                className="w-full bg-forge-black p-2 border border-gray-700 text-white focus:border-forge-neon outline-none"
                value={editItem.phase || ''}
                onChange={e => setEditItem({...editItem, phase: e.target.value})}
              />
              <input 
                placeholder="Title" 
                className="w-full bg-forge-black p-2 border border-gray-700 text-white focus:border-forge-neon outline-none"
                value={editItem.title || ''}
                onChange={e => setEditItem({...editItem, title: e.target.value})}
              />
              <select 
                className="w-full bg-forge-black p-2 border border-gray-700 text-white focus:border-forge-neon outline-none"
                value={editItem.status || 'Planned'}
                onChange={e => setEditItem({...editItem, status: e.target.value as any})}
              >
                <option value="Completed">Completed</option>
                <option value="In Progress">In Progress</option>
                <option value="Planned">Planned</option>
              </select>
              <input 
                placeholder="Date (e.g. Q4 2025)" 
                className="w-full bg-forge-black p-2 border border-gray-700 text-white focus:border-forge-neon outline-none"
                value={editItem.date || ''}
                onChange={e => setEditItem({...editItem, date: e.target.value})}
              />
              <textarea 
                placeholder="Details" 
                className="w-full bg-forge-black p-2 border border-gray-700 text-white h-24 focus:border-forge-neon outline-none"
                value={editItem.details || ''}
                onChange={e => setEditItem({...editItem, details: e.target.value})}
              />
              <div className="flex justify-end gap-2 mt-4">
                <button onClick={() => setEditItem(null)} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">CANCEL</button>
                <button onClick={handleSaveRoadmap} className="px-4 py-2 bg-forge-magma text-white hover:bg-orange-600 transition-colors">SAVE</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        
        {/* Roadmap Column */}
        <div>
          <div className="flex justify-between items-end mb-12 border-l-4 border-forge-neon pl-4">
            <div>
              <h2 className="text-3xl font-serif font-bold text-white mb-2">Prophecies & Plans</h2>
              <p className="text-gray-400 font-mono text-sm">TIMELINE_STATUS: ACTIVE</p>
            </div>
            {isAdmin && (
              <button 
                onClick={() => setEditItem({ status: 'Planned' })}
                className="bg-forge-neon/20 text-forge-neon p-2 rounded hover:bg-forge-neon/40 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="relative border-l-2 border-forge-metal ml-3 space-y-12">
            {visibleRoadmap.map((item) => (
              <div key={item.id} className={`relative pl-8 group ${item.hidden ? 'opacity-50 grayscale' : ''}`}>
                {/* Connector Dot */}
                <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 
                  ${item.status === 'Completed' ? 'bg-forge-magma border-forge-magma' : 
                    item.status === 'In Progress' ? 'bg-forge-black border-forge-neon animate-pulse' : 
                    'bg-forge-black border-gray-600'} 
                  transition-colors`}
                ></div>

                {isAdmin && (
                  <div className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <button onClick={() => setEditItem(item)} className="text-blue-400 hover:text-blue-300"><Edit className="w-4 h-4"/></button>
                    <button onClick={() => toggleHidden(item)} className={`hover:text-white ${item.hidden ? 'text-yellow-500' : 'text-gray-400'}`}>{item.hidden ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}</button>
                    <button onClick={() => { if(confirm('Delete?')) deleteRoadmapItem(item.id) }} className="text-red-400 hover:text-red-300"><Trash2 className="w-4 h-4"/></button>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                  <span className={`font-mono text-xs px-2 py-0.5 rounded border
                    ${item.status === 'Completed' ? 'text-forge-magma border-forge-magma/30 bg-forge-magma/10' :
                      item.status === 'In Progress' ? 'text-forge-neon border-forge-neon/30 bg-forge-neon/10' :
                      'text-gray-500 border-gray-700'}
                  `}>
                    {item.status.toUpperCase()}
                  </span>
                  <span className="text-gray-500 font-mono text-sm mt-1 sm:mt-0">{item.date}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-200 mt-2">{item.title}</h3>
                <p className="text-gray-400 mt-2 text-sm leading-relaxed border-l-2 border-transparent group-hover:border-forge-metal pl-0 group-hover:pl-4 transition-all duration-300">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Column */}
        <div>
          <div className="mb-12 border-l-4 border-forge-magma pl-4">
            <h2 className="text-3xl font-serif font-bold text-white mb-2">Engineer's Aptitude</h2>
            <p className="text-gray-400 font-mono text-sm">DIAGNOSTIC_RESULT: OPTIMAL</p>
          </div>

          <div className="bg-forge-metal/10 border border-forge-metal p-6 rounded-sm relative overflow-hidden min-h-[400px] outline-none focus:outline-none">
            {/* Decorative background lines */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px] pointer-events-none"></div>

            <div className="h-[350px] w-full relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                {/* 
                   Pass a shallow copy of data to Chart to ensure it doesn't try to mutate state objects 
                   which might be frozen if they came from constants.
                */}
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillStats.map(s => ({...s}))}>
                  <PolarGrid stroke="#2d2d35" />
                  <PolarAngleAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12, fontFamily: 'Space Mono' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Skill Level"
                    dataKey="value"
                    stroke="#ea580c"
                    strokeWidth={2}
                    fill="#ea580c"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Admin Edit Stats - Dedicated Console Below Chart */}
          {isAdmin && (
            <div className="mt-6 bg-forge-dark border border-forge-metal p-6 shadow-lg animate-in fade-in duration-300">
                <div className="flex items-center gap-2 mb-6 border-b border-gray-800 pb-2">
                    <Settings className="w-5 h-5 text-forge-neon" />
                    <h3 className="font-mono text-forge-neon tracking-wider text-sm">SYSTEM_CALIBRATION_CONSOLE</h3>
                </div>
                
                <div className="space-y-4">
                  {skillStats.map((stat, idx) => (
                    <div 
                        key={idx} 
                        onClick={() => setSelectedStatIndex(idx)}
                        className={`flex flex-col gap-2 p-3 bg-forge-black/50 border rounded cursor-pointer transition-all duration-200
                           ${selectedStatIndex === idx 
                                ? 'border-forge-magma shadow-[0_0_10px_rgba(255,51,0,0.2)] bg-forge-magma/5' 
                                : 'border-gray-800 hover:border-gray-600'}
                        `}
                    >
                      <div className="flex justify-between items-center">
                          <input 
                             value={stat.name}
                             onChange={(e) => updateStatName(idx, e.target.value)}
                             className="bg-transparent text-gray-200 font-mono text-sm border-b border-gray-700 focus:border-forge-magma focus:outline-none w-full mr-4 uppercase tracking-wide"
                             placeholder="PARAMETER_NAME"
                          />
                      </div>
                      
                      <div className="flex items-center gap-4">
                          <Sliders className="w-4 h-4 text-gray-600" />
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={stat.value} 
                            onChange={(e) => updateStatValue(idx, parseInt(e.target.value))}
                            className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-forge-magma"
                          />
                          <span className="font-mono text-forge-magma w-10 text-right text-sm">{stat.value}%</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-6">
                  <button 
                    type="button"
                    onClick={addStat} 
                    className="flex-1 py-3 border border-dashed border-gray-600 text-gray-400 hover:text-forge-neon hover:border-forge-neon hover:bg-forge-neon/5 transition-all font-mono text-xs flex items-center justify-center gap-2 uppercase tracking-widest"
                  >
                    <Plus className="w-4 h-4" /> Initialize_New_Parameter
                  </button>

                  <button 
                      type="button"
                      onClick={handleDeleteSelected}
                      disabled={selectedStatIndex === null}
                      className={`flex-1 py-3 border font-mono text-xs flex items-center justify-center gap-2 uppercase tracking-widest transition-all
                          ${selectedStatIndex !== null 
                              ? 'border-red-500/50 text-red-400 bg-red-900/10 hover:bg-red-900/30 hover:text-red-300 cursor-pointer shadow-[0_0_15px_rgba(220,38,38,0.1)]' 
                              : 'border-gray-800 text-gray-700 bg-gray-900/20 cursor-not-allowed opacity-50'}
                      `}
                  >
                      <Trash2 className="w-4 h-4" /> TERMINATE_SELECTED
                  </button>
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
