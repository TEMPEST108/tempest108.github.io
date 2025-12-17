
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { ExternalLink, Calendar, Plus, Trash2, Edit, X, Eye, EyeOff } from 'lucide-react';
import { Project } from '../types';
import { uploadToCloudinary } from '../services/cloudinaryService';

export const Portfolio: React.FC = () => {
  const { projects, addProject, updateProject, deleteProject, isAdmin } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Project>>({});
  const [isAdding, setIsAdding] = useState(false);
  
  // Upload State
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const visibleProjects = isAdmin ? projects : projects.filter(p => !p.hidden);

  const startEdit = (project: Project) => {
    setEditingId(project.id);
    setEditForm(project);
    setIsAdding(false);
    setUploadError('');
  };

  const startAdd = () => {
    setEditingId(null);
    setEditForm({
      title: '',
      category: 'Modeling',
      description: '',
      imageUrl: '',
      tools: [],
      year: new Date().getFullYear().toString(),
      hidden: false
    });
    setIsAdding(true);
    setUploadError('');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError('');
    try {
      const url = await uploadToCloudinary(file);
      setEditForm(prev => ({ ...prev, imageUrl: url }));
    } catch (error) {
      setUploadError('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const saveProject = async () => {
    if (!editForm.title || !editForm.description) return;

    const projectData = {
      ...editForm,
      tools: typeof editForm.tools === 'string' 
        ? (editForm.tools as string).split(',').map(t => t.trim()) 
        : editForm.tools || []
    } as Project;

    if (isAdding) {
      addProject(projectData);
    } else if (editingId) {
      updateProject(editingId, projectData);
    }
    cancelEdit();
  };

  const toggleHidden = (project: Project) => {
    updateProject(project.id, { ...project, hidden: !project.hidden });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
    setIsAdding(false);
    setUploading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex justify-between items-end mb-12 border-l-4 border-forge-neon pl-6">
        <div>
          <h2 className="text-4xl font-serif font-bold text-white mb-2 tracking-tight">Forged Artifacts</h2>
          <div className="flex items-center gap-2 text-forge-neon font-mono text-sm">
             <span className="w-2 h-2 bg-forge-neon rounded-full animate-pulse-fast"></span>
             ARCHIVE_ACCESS: GRANTED
          </div>
        </div>
        {isAdmin && !isAdding && (
          <button 
            onClick={startAdd}
            className="flex items-center gap-2 bg-forge-neon/20 border border-forge-neon text-forge-neon px-4 py-2 hover:bg-forge-neon hover:text-black transition-all font-mono text-xs"
          >
            <Plus className="w-4 h-4" /> ADD_ARTIFACT
          </button>
        )}
      </div>

      {/* Edit/Add Form Modal Overlay */}
      {(editingId || isAdding) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
           <div className="bg-forge-dark border-2 border-forge-neon p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[0_0_50px_rgba(0,243,255,0.2)]">
             <div className="flex justify-between mb-6 border-b border-gray-800 pb-4">
               <h3 className="text-xl font-mono text-forge-neon tracking-wider">{isAdding ? 'NEW_BLUEPRINT' : 'MODIFY_SCHEMATIC'}</h3>
               <button onClick={cancelEdit}><X className="text-gray-500 hover:text-white" /></button>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-forge-neon text-xs font-mono mb-2">TITLE</label>
                  <input 
                    value={editForm.title || ''} 
                    onChange={e => setEditForm({...editForm, title: e.target.value})}
                    className="w-full bg-forge-black border border-gray-700 p-3 text-white focus:border-forge-neon focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-forge-neon text-xs font-mono mb-2">CATEGORY</label>
                  <select 
                    value={editForm.category || 'Modeling'}
                    onChange={e => setEditForm({...editForm, category: e.target.value as any})}
                    className="w-full bg-forge-black border border-gray-700 p-3 text-white focus:border-forge-neon focus:outline-none"
                  >
                    <option value="Modeling">Modeling</option>
                    <option value="Animation">Animation</option>
                    <option value="Architecture">Architecture</option>
                    <option value="Character">Character</option>
                  </select>
                </div>
                <div>
                  <label className="block text-forge-neon text-xs font-mono mb-2">YEAR</label>
                  <input 
                    value={editForm.year || ''} 
                    onChange={e => setEditForm({...editForm, year: e.target.value})}
                    className="w-full bg-forge-black border border-gray-700 p-3 text-white focus:border-forge-neon focus:outline-none"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-forge-neon text-xs font-mono mb-2">DESCRIPTION</label>
                  <textarea 
                    value={editForm.description || ''} 
                    onChange={e => setEditForm({...editForm, description: e.target.value})}
                    className="w-full bg-forge-black border border-gray-700 p-3 text-white h-24 focus:border-forge-neon focus:outline-none"
                  />
                </div>
                
                {/* Image Upload Section */}
                <div className="col-span-2">
                  <label className="block text-forge-neon text-xs font-mono mb-2">IMAGE</label>
                  <div className="flex flex-col gap-2">
                    <input 
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="w-full bg-forge-black border border-gray-700 p-2 text-white text-xs file:mr-4 file:py-2 file:px-4 file:rounded-none file:border-0 file:text-xs file:font-semibold file:bg-forge-neon file:text-black hover:file:bg-cyan-300"
                    />
                    {uploading && <p className="text-forge-neon text-xs animate-pulse">UPLOADING_DATA_PACKET...</p>}
                    {uploadError && <p className="text-red-500 text-xs">{uploadError}</p>}
                    
                    <div className="flex items-center gap-2">
                       <span className="text-gray-500 text-xs">OR USE URL:</span>
                       <input 
                        value={editForm.imageUrl || ''} 
                        onChange={e => setEditForm({...editForm, imageUrl: e.target.value})}
                        className="flex-grow bg-forge-black border border-gray-700 p-2 text-white text-xs focus:border-forge-neon focus:outline-none"
                        placeholder="https://..."
                      />
                    </div>
                  </div>
                  {editForm.imageUrl && (
                    <div className="mt-2 h-32 w-full overflow-hidden border border-gray-700">
                      <img src={editForm.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div className="col-span-2">
                  <label className="block text-forge-neon text-xs font-mono mb-2">TOOLS (comma separated)</label>
                  <input 
                    value={Array.isArray(editForm.tools) ? editForm.tools.join(', ') : editForm.tools || ''} 
                    onChange={e => setEditForm({...editForm, tools: e.target.value as any})}
                    className="w-full bg-forge-black border border-gray-700 p-3 text-white focus:border-forge-neon focus:outline-none"
                  />
                </div>
             </div>

             <div className="mt-8 flex justify-end gap-4">
               <button onClick={cancelEdit} className="px-6 py-2 border border-gray-700 text-gray-400 hover:text-white hover:border-white font-mono text-sm transition-colors">CANCEL</button>
               <button 
                onClick={saveProject} 
                disabled={uploading}
                className="px-6 py-2 bg-forge-neon text-black font-mono font-bold hover:bg-cyan-300 transition-colors disabled:opacity-50"
               >
                 {uploading ? 'PROCESSING...' : 'SAVE_DATA'}
               </button>
             </div>
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {visibleProjects.map((project) => (
          <div 
            key={project.id} 
            className={`group relative bg-forge-metal/40 border border-forge-metal backdrop-blur-sm hover:border-forge-neon transition-all duration-300 overflow-hidden ${project.hidden ? 'opacity-50 grayscale' : ''}`}
          >
            {isAdmin && (
              <div className="absolute top-2 left-2 z-20 flex gap-2">
                 <button 
                  onClick={() => startEdit(project)}
                  className="p-2 bg-blue-600/80 text-white backdrop-blur-md hover:bg-blue-600 transition-colors"
                  title="Edit"
                 >
                   <Edit className="w-4 h-4" />
                 </button>
                 <button 
                  onClick={() => toggleHidden(project)}
                  className={`p-2 backdrop-blur-md transition-colors text-white ${project.hidden ? 'bg-yellow-600/80 hover:bg-yellow-600' : 'bg-gray-600/80 hover:bg-gray-500'}`}
                  title={project.hidden ? "Show" : "Hide"}
                 >
                   {project.hidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                 </button>
                 <button 
                  onClick={() => { if(window.confirm('Delete artifact?')) deleteProject(project.id); }}
                  className="p-2 bg-red-600/80 text-white backdrop-blur-md hover:bg-red-600 transition-colors"
                  title="Delete"
                 >
                   <Trash2 className="w-4 h-4" />
                 </button>
              </div>
            )}

            <div className="aspect-w-16 aspect-h-9 relative h-64 overflow-hidden border-b border-forge-metal group-hover:border-forge-neon/50 transition-colors">
              <img 
                src={project.imageUrl || 'https://picsum.photos/800/600'} 
                alt={project.title}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105 filter grayscale sepia-[.2] group-hover:grayscale-0 group-hover:sepia-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forge-dark via-transparent to-transparent opacity-90"></div>
              
              {/* Tech Overlay on Image */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.1)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            <div className="p-6 relative">
              <div className="absolute -top-6 right-6 bg-forge-black border border-forge-neon px-3 py-1 text-forge-neon text-xs font-mono shadow-[0_0_10px_rgba(0,243,255,0.2)]">
                {project.category.toUpperCase()}
              </div>

              <h3 className="text-2xl font-serif font-bold text-white mb-2 group-hover:text-forge-neon transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-400 mb-6 text-sm leading-relaxed border-l border-gray-700 pl-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tools.map((tool, idx) => (
                  <span key={idx} className="text-[10px] font-mono tracking-wider text-gray-300 bg-forge-metal border border-gray-700 px-2 py-1 uppercase">
                    {tool}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 font-mono border-t border-gray-800 pt-4 group-hover:border-forge-neon/30 transition-colors">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3 h-3 text-forge-magma" />
                  <span className="text-gray-300">{project.year}</span>
                </div>
                <button className="flex items-center gap-1 text-forge-neon hover:text-white transition-colors cursor-pointer group/link">
                  VIEW SCHEMATICS <ExternalLink className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-forge-neon opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-forge-neon opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
          </div>
        ))}
      </div>
    </div>
  );
};
