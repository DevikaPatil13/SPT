import React, { useState, useEffect } from 'react';
// eslint-disable-next-line
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, FileText, Link, Trash2, BookOpen, Download, Search, FolderPlus } from 'lucide-react';

const TeacherResourceVault = () => {
  const [resources, setResources] = useState([]);
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [category, setCategory] = useState("Notes");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('resources_SY') || '[]');
    setResources(saved);
  }, []);

  const handleUpload = () => {
    if (!title || !link) return alert("Please fill Title and Link!");
    
    const newResource = {
      id: Date.now(),
      title,
      link,
      category,
      date: new Date().toLocaleDateString(),
    };

    const updated = [newResource, ...resources];
    setResources(updated);
    localStorage.setItem('resources_SY', JSON.stringify(updated));
    setTitle(""); setLink("");
    window.dispatchEvent(new Event('storage'));
  };

  const deleteResource = (id) => {
    const filtered = resources.filter(r => r.id !== id);
    setResources(filtered);
    localStorage.setItem('resources_SY', JSON.stringify(filtered));
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 bg-[#f8fafc] min-h-screen space-y-10">
      
      {/* --- HEADER BOX (Your Signature Style) --- */}
      <div className="bg-[#111827] p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl font-black tracking-tighter italic">Resource <span className="text-emerald-500">Vault.</span></h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-2">Upload Study Material & Links</p>
          
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
            <input 
              type="text" placeholder="Material Title (e.g. Unit 1 Notes)" 
              className="md:col-span-2 bg-white/10 border border-white/20 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 text-sm" 
              value={title} onChange={(e) => setTitle(e.target.value)} 
            />
            <select 
              className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 text-sm text-slate-300"
              value={category} onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Notes" className="text-black">Notes</option>
              <option value="PDF" className="text-black">PDF Document</option>
              <option value="Link" className="text-black">Video Link</option>
            </select>
            <button onClick={handleUpload} className="bg-emerald-500 hover:bg-emerald-600 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20">
              <FolderPlus size={18} /> Add Material
            </button>
          </div>
          <input 
            type="text" placeholder="Paste Drive Link or URL here..." 
            className="w-full mt-4 bg-white/10 border border-white/20 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 text-sm"
            value={link} onChange={(e) => setLink(e.target.value)}
          />
        </div>
      </div>

      {/* --- RESOURCE GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {resources.map(r => (
            <motion.div key={r.id} layout initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl">
                  {r.category === "Link" ? <Link size={20}/> : <FileText size={20}/>}
                </div>
                <div>
                  <h3 className="font-black text-slate-800 text-sm leading-tight">{r.title}</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">{r.category} • {r.date}</p>
                </div>
              </div>
              <button onClick={() => deleteResource(r.id)} className="text-slate-200 hover:text-rose-500 p-2 transition-colors">
                <Trash2 size={18} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default TeacherResourceVault;