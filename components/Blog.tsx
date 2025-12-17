
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Calendar, Clock, Tag, ChevronRight, X, Plus, Edit, Trash2, Quote, Star, Upload, Eye, EyeOff } from 'lucide-react';
import { BlogPost, Review } from '../types';
import { uploadToCloudinary } from '../services/cloudinaryService';

export const Blog: React.FC = () => {
  const { 
    blogPosts, addBlogPost, updateBlogPost, deleteBlogPost,
    reviews, addReview, updateReview, deleteReview,
    isAdmin 
  } = useData();
  
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);
  const [editReview, setEditReview] = useState<Partial<Review> | null>(null);
  
  // Upload State
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const visibleBlogPosts = isAdmin ? blogPosts : blogPosts.filter(p => !p.hidden);
  const visibleReviews = isAdmin ? reviews : reviews.filter(r => !r.hidden);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError('');
    try {
      const url = await uploadToCloudinary(file);
      setEditingPost(prev => ({ ...prev, imageUrl: url }));
    } catch (error) {
      setUploadError('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleSavePost = () => {
    if (!editingPost) return;
    
    // Process tags
    const tagsArray = typeof editingPost.tags === 'string' 
      ? (editingPost.tags as string).split(',').map((t: string) => t.trim()) 
      : editingPost.tags || [];

    if (editingPost.id) {
      updateBlogPost(editingPost.id, { ...editingPost, tags: tagsArray } as BlogPost);
    } else {
      addBlogPost({
        ...editingPost,
        tags: tagsArray,
        date: editingPost.date || new Date().toISOString().split('T')[0],
        readTime: editingPost.readTime || '5 min read',
        hidden: false
      } as BlogPost);
    }
    setEditingPost(null);
    setUploading(false);
  };

  const handleSaveReview = () => {
    if (!editReview) return;
    // Simple validation
    if (!editReview.clientName || !editReview.text) {
      alert("Please provide at least a Name and your Review text.");
      return;
    }

    if (editReview.id) {
      updateReview(editReview.id, editReview as Review);
    } else {
      addReview({ 
        ...editReview, 
        rating: editReview.rating || 5,
        date: editReview.date || new Date().toISOString().split('T')[0],
        hidden: false
      } as Review);
    }
    setEditReview(null);
  };

  const togglePostHidden = (post: BlogPost) => {
      updateBlogPost(post.id, { ...post, hidden: !post.hidden });
  };

  const toggleReviewHidden = (review: Review) => {
      updateReview(review.id, { ...review, hidden: !review.hidden });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* --- MANUSCRIPTS HEADER --- */}
      <div className="flex justify-between items-end mb-12 border-l-4 border-forge-neon pl-6">
        <div>
          <h2 className="text-4xl font-serif font-bold text-white mb-2 tracking-tight">Manuscripts</h2>
          <div className="flex items-center gap-2 text-forge-neon font-mono text-sm">
             <span className="w-2 h-2 bg-forge-neon rounded-full animate-pulse-fast"></span>
             KNOWLEDGE_BASE: ONLINE
          </div>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setEditingPost({ title: '', content: '', excerpt: '', tags: [] })}
            className="flex items-center gap-2 bg-forge-neon/20 border border-forge-neon text-forge-neon px-4 py-2 hover:bg-forge-neon hover:text-black transition-all font-mono text-xs"
          >
            <Plus className="w-4 h-4" /> WRITE_SCROLL
          </button>
        )}
      </div>

      {/* --- BLOG GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {visibleBlogPosts.map((post) => (
          <div 
            key={post.id}
            className={`group relative bg-forge-metal/30 border border-forge-metal hover:border-forge-neon/50 transition-all duration-300 flex flex-col h-full overflow-hidden ${post.hidden ? 'opacity-50 grayscale' : ''}`}
          >
             {isAdmin && (
               <div className="absolute top-2 right-2 flex gap-2 z-20">
                  <button onClick={(e) => { e.stopPropagation(); setEditingPost(post); }} className="p-2 bg-blue-600/20 text-blue-400 hover:text-white border border-blue-500/50"><Edit className="w-3 h-3"/></button>
                  <button onClick={(e) => { e.stopPropagation(); togglePostHidden(post); }} className={`p-2 border ${post.hidden ? 'bg-yellow-600/20 text-yellow-500 border-yellow-500/50' : 'bg-gray-600/20 text-gray-400 border-gray-500/50'}`}><{post.hidden ? EyeOff : Eye} className="w-3 h-3"/></button>
                  <button onClick={(e) => { e.stopPropagation(); if(confirm('Burn this scroll?')) deleteBlogPost(post.id); }} className="p-2 bg-red-600/20 text-red-400 hover:text-white border border-red-500/50"><Trash2 className="w-3 h-3"/></button>
               </div>
             )}

             {post.imageUrl && (
               <div className="h-48 overflow-hidden relative border-b border-forge-metal">
                 <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                 <div className="absolute inset-0 bg-gradient-to-t from-forge-metal/90 to-transparent"></div>
               </div>
             )}

             <div className="p-6 flex flex-col flex-grow">
               <div className="flex gap-2 mb-4">
                 {post.tags.map((tag, idx) => (
                   <span key={idx} className="text-[10px] font-mono text-forge-neon bg-forge-neon/10 px-2 py-0.5 border border-forge-neon/20 uppercase tracking-wider">
                     {tag}
                   </span>
                 ))}
               </div>

               <h3 className="text-2xl font-serif font-bold text-white mb-3 group-hover:text-forge-magma transition-colors">
                 {post.title}
               </h3>
               
               <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow border-l border-gray-700 pl-3">
                 {post.excerpt}
               </p>

               <div className="flex items-center justify-between text-xs font-mono text-gray-500 mt-auto pt-4 border-t border-gray-800">
                  <div className="flex items-center gap-4">
                     <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                     <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                  </div>
                  <button 
                    onClick={() => setReadingPost(post)}
                    className="flex items-center gap-1 text-white hover:text-forge-neon transition-colors group/btn"
                  >
                    READ_DATA <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform"/>
                  </button>
               </div>
             </div>
          </div>
        ))}
      </div>

      {/* --- REVIEWS SECTION --- */}
      <div className="border-t border-forge-metal pt-20">
        <div className="flex justify-between items-end mb-12">
           <div className="border-l-4 border-gray-600 pl-4">
              <h2 className="text-3xl font-serif font-bold text-white mb-2">Chronicles of Satisfaction</h2>
              <p className="text-gray-400 font-mono text-sm">CLIENT_TESTIMONIALS_LOG</p>
           </div>
           
           <button 
             onClick={() => setEditReview({ clientName: '', text: '', rating: 5 })}
             className="flex items-center gap-2 bg-forge-magma/10 border border-forge-magma text-forge-magma px-6 py-2 hover:bg-forge-magma hover:text-white transition-all font-mono text-xs tracking-wider"
           >
             <Plus className="w-4 h-4" /> ADD_ENTRY
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleReviews.map((review) => (
            <div key={review.id} className={`bg-forge-black border border-gray-800 p-8 relative group hover:border-gray-600 transition-colors ${review.hidden ? 'opacity-50 grayscale' : ''}`}>
              <Quote className="absolute top-6 right-6 text-forge-metal w-10 h-10 group-hover:text-forge-magma/20 transition-colors" />
              
              {isAdmin && (
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-black/50 p-1 rounded">
                   <button onClick={() => setEditReview(review)} className="text-blue-400 hover:text-white"><Edit className="w-3 h-3"/></button>
                   <button onClick={() => toggleReviewHidden(review)} className={`hover:text-white ${review.hidden ? 'text-yellow-500' : 'text-gray-400'}`}>{review.hidden ? <EyeOff className="w-3 h-3"/> : <Eye className="w-3 h-3"/>}</button>
                   <button onClick={() => { if(confirm('Delete log?')) deleteReview(review.id) }} className="text-red-400 hover:text-white"><Trash2 className="w-3 h-3"/></button>
                </div>
              )}

              <div className="flex gap-1 mb-4 text-forge-magma">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-800'}`} />
                ))}
              </div>

              <p className="text-gray-300 italic mb-6 font-sans leading-relaxed text-sm">"{review.text}"</p>

              <div className="flex items-center gap-3 mt-auto">
                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center font-mono text-xs text-white font-bold border border-gray-600">
                    {review.clientName.charAt(0)}
                 </div>
                 <div>
                   <h4 className="text-white font-bold text-sm font-serif">{review.clientName}</h4>
                   <p className="text-gray-500 text-xs font-mono">{review.company}</p>
                 </div>
                 <span className="ml-auto text-xs text-gray-600 font-mono">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MODALS --- */}

      {/* Reading Modal */}
      {readingPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 overflow-y-auto">
           <div className="bg-forge-black border border-forge-metal w-full max-w-4xl min-h-[50vh] relative shadow-[0_0_100px_rgba(234,88,12,0.1)] my-10 animate-in fade-in duration-300">
              <button 
                onClick={() => setReadingPost(null)}
                className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white transition-colors z-50"
              >
                <X className="w-6 h-6" />
              </button>

              {readingPost.imageUrl && (
                <div className="h-64 w-full relative">
                   <img src={readingPost.imageUrl} className="w-full h-full object-cover opacity-40 mask-image-gradient" />
                   <div className="absolute inset-0 bg-gradient-to-t from-forge-black to-transparent"></div>
                </div>
              )}

              <div className="px-8 md:px-16 py-10 relative -mt-20">
                 <div className="flex gap-2 mb-6 justify-center">
                    {readingPost.tags.map(tag => (
                       <span key={tag} className="text-xs font-mono text-forge-magma border border-forge-magma/30 px-3 py-1 bg-black/50 backdrop-blur-sm">
                          #{tag}
                       </span>
                    ))}
                 </div>

                 <h1 className="text-3xl md:text-5xl font-serif font-bold text-center text-white mb-8 leading-tight drop-shadow-lg">
                    {readingPost.title}
                 </h1>

                 <div className="flex justify-center gap-8 text-xs font-mono text-gray-500 mb-12 border-y border-gray-800 py-4">
                    <span>PUBLISHED: {readingPost.date}</span>
                    <span>EST_TIME: {readingPost.readTime}</span>
                    <span>AUTHOR: BEZALEL</span>
                 </div>

                 <div className="prose prose-invert prose-lg max-w-none font-sans text-gray-300 leading-relaxed">
                    {readingPost.content.split('\n').map((para, i) => (
                       <p key={i} className="mb-4">{para}</p>
                    ))}
                 </div>
                 
                 <div className="mt-16 pt-8 border-t border-forge-metal text-center">
                    <button onClick={() => setReadingPost(null)} className="text-forge-neon font-mono text-sm hover:underline">
                       CLOSE_MANUSCRIPT
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Edit/Create Post Modal */}
      {editingPost && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-md p-4">
           <div className="bg-forge-dark border-2 border-forge-neon p-6 w-full max-w-3xl h-[80vh] flex flex-col shadow-2xl">
             <div className="flex justify-between mb-4 border-b border-gray-800 pb-4">
               <h3 className="text-xl font-mono text-forge-neon">EDIT_LOG</h3>
               <button onClick={() => { setEditingPost(null); setUploading(false); }}><X className="text-gray-500 hover:text-white" /></button>
             </div>
             
             <div className="flex-grow overflow-y-auto space-y-4 pr-2">
                <input 
                  placeholder="Title"
                  value={editingPost.title || ''} 
                  onChange={e => setEditingPost({...editingPost, title: e.target.value})}
                  className="w-full bg-forge-black border border-gray-700 p-3 text-white focus:border-forge-neon focus:outline-none text-lg font-bold"
                />
                
                {/* Image Upload for Blog */}
                <div className="grid grid-cols-2 gap-4">
                   <div className="flex flex-col gap-2">
                      <label className="text-xs text-forge-neon font-mono">COVER IMAGE</label>
                      <input 
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="w-full bg-forge-black border border-gray-700 p-2 text-white text-xs file:mr-4 file:py-2 file:px-4 file:rounded-none file:border-0 file:text-xs file:font-semibold file:bg-forge-neon file:text-black hover:file:bg-cyan-300"
                      />
                      {uploading && <p className="text-forge-neon text-xs animate-pulse">UPLOADING...</p>}
                      {uploadError && <p className="text-red-500 text-xs">{uploadError}</p>}
                   </div>

                   <input 
                     placeholder="Or Image URL"
                     value={editingPost.imageUrl || ''} 
                     onChange={e => setEditingPost({...editingPost, imageUrl: e.target.value})}
                     className="w-full bg-forge-black border border-gray-700 p-3 text-white focus:border-forge-neon focus:outline-none font-mono text-sm"
                   />
                </div>
                {editingPost.imageUrl && (
                   <img src={editingPost.imageUrl} className="w-full h-32 object-cover border border-gray-700" alt="Preview" />
                )}

                <input 
                   placeholder="Read Time (e.g. 5 min)"
                   value={editingPost.readTime || ''} 
                   onChange={e => setEditingPost({...editingPost, readTime: e.target.value})}
                   className="w-full bg-forge-black border border-gray-700 p-3 text-white focus:border-forge-neon focus:outline-none font-mono text-sm"
                 />

                <input 
                   placeholder="Tags (comma separated)"
                   value={Array.isArray(editingPost.tags) ? editingPost.tags.join(', ') : editingPost.tags || ''} 
                   onChange={e => setEditingPost({...editingPost, tags: e.target.value as any})}
                   className="w-full bg-forge-black border border-gray-700 p-3 text-white focus:border-forge-neon focus:outline-none font-mono text-sm"
                />
                 <textarea 
                   placeholder="Short Excerpt"
                   value={editingPost.excerpt || ''} 
                   onChange={e => setEditingPost({...editingPost, excerpt: e.target.value})}
                   className="w-full bg-forge-black border border-gray-700 p-3 text-white h-24 focus:border-forge-neon focus:outline-none"
                 />
                <textarea 
                   placeholder="Full Content (use line breaks for paragraphs)"
                   value={editingPost.content || ''} 
                   onChange={e => setEditingPost({...editingPost, content: e.target.value})}
                   className="w-full bg-forge-black border border-gray-700 p-3 text-white h-64 focus:border-forge-neon focus:outline-none font-sans text-sm leading-relaxed"
                />
             </div>

             <div className="mt-4 pt-4 border-t border-gray-800 flex justify-end gap-4">
               <button onClick={() => { setEditingPost(null); setUploading(false); }} className="px-6 py-2 border border-gray-700 text-gray-400 hover:text-white transition-colors">CANCEL</button>
               <button 
                  onClick={handleSavePost} 
                  disabled={uploading}
                  className="px-6 py-2 bg-forge-neon text-black font-bold hover:bg-cyan-300 transition-colors disabled:opacity-50"
               >
                 {uploading ? 'UPLOADING...' : 'SAVE_LOG'}
               </button>
             </div>
           </div>
        </div>
      )}

      {/* Review Form Modal */}
      {editReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-forge-dark border border-forge-magma p-6 w-full max-w-md rounded shadow-2xl relative">
            <button onClick={() => setEditReview(null)} className="absolute top-2 right-2 text-gray-500 hover:text-white"><X className="w-5 h-5"/></button>
            <h3 className="text-xl font-mono text-forge-magma mb-4 tracking-wider">LOG_CHRONICLE</h3>
            <div className="space-y-3">
              <input 
                placeholder="Your Name *" 
                className="w-full bg-forge-black p-3 border border-gray-700 text-white focus:border-forge-magma outline-none placeholder-gray-600"
                value={editReview.clientName || ''}
                onChange={e => setEditReview({...editReview, clientName: e.target.value})}
              />
              <input 
                placeholder="Company / Organization (Optional)" 
                className="w-full bg-forge-black p-3 border border-gray-700 text-white focus:border-forge-magma outline-none placeholder-gray-600"
                value={editReview.company || ''}
                onChange={e => setEditReview({...editReview, company: e.target.value})}
              />
              <div className="flex items-center gap-4 bg-forge-black p-2 border border-gray-700">
                <label className="text-gray-400 text-sm font-mono">RATING_LEVEL:</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setEditReview({...editReview, rating: star})}
                      className={`transition-transform hover:scale-110 ${
                        (editReview.rating || 5) >= star ? 'text-forge-magma' : 'text-gray-700'
                      }`}
                    >
                      <Star className="w-5 h-5 fill-current" />
                    </button>
                  ))}
                </div>
              </div>
              <textarea 
                placeholder="Your Feedback *" 
                className="w-full bg-forge-black p-3 border border-gray-700 text-white h-32 focus:border-forge-magma outline-none placeholder-gray-600 resize-none"
                value={editReview.text || ''}
                onChange={e => setEditReview({...editReview, text: e.target.value})}
              />
              
              {/* Date field is hidden for non-admins, defaults to today automatically */}
              {isAdmin && (
                 <input 
                  type="date"
                  className="w-full bg-forge-black p-2 border border-gray-700 text-white focus:border-forge-magma outline-none"
                  value={editReview.date || ''}
                  onChange={e => setEditReview({...editReview, date: e.target.value})}
                />
              )}

              <div className="flex justify-end gap-2 mt-6">
                <button onClick={() => setEditReview(null)} className="px-4 py-2 text-gray-500 hover:text-white font-mono text-xs transition-colors">DISCARD</button>
                <button onClick={handleSaveReview} className="px-6 py-2 bg-forge-magma text-white hover:bg-orange-600 font-mono text-xs font-bold tracking-wider transition-colors shadow-[0_0_15px_rgba(255,51,0,0.3)]">
                  COMMIT_LOG
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
