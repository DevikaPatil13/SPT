
import React, { useState, useEffect } from 'react';
// eslint-disable-next-line
import { motion, AnimatePresence } from 'framer-motion';
import { Search, BookOpen, Download, FileText, Link as LinkIcon, ExternalLink, GraduationCap, Folder } from 'lucide-react';

const StudentResourceVault = () => {
  const [resources, setResources] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchResources = () => {
      const saved = JSON.parse(localStorage.getItem('resources_SY') || '[]');
      setResources(saved);
    };
    fetchResources();
    window.addEventListener('storage', fetchResources);
    return () => window.removeEventListener('storage', fetchResources);
  }, []);

  const filtered = resources.filter(r => r.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 bg-[#f8fafc] min-h-screen space-y-10">
      
      {/* 1. PREMIUM DARK HEADER (Exactly like your Grade History) */}
      <motion.div 
        initial={{ y: -20 }} 
        animate={{ y: 0 }} 
        className="relative p-12 bg-slate-900 rounded-[3.5rem] overflow-hidden shadow-2xl"
      >
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-indigo-400 font-black text-[10px] uppercase tracking-[0.3em]">
              <Folder size={14}/> Academic Library
            </div>
            <h1 className="text-5xl font-black text-white tracking-tighter leading-none">
              Resource <span className="text-indigo-500 italic">Vault.</span>
            </h1>
            <p className="text-slate-400 font-medium max-w-sm">
              Access all certified study materials, handwritten notes and digital assets.
            </p>
          </div>

          
        </div>

        {/* Decorative Background Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/20 blur-[100px] rounded-full" />
      </motion.div>
      <br></br>

      {/* 2. SEARCH BAR (Glassy Look) */}
      <div className="relative max-w-2xl mx-auto -mt-10 z-20">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search by title or category..." 
          className="w-full bg-white border-none shadow-xl shadow-slate-200/50 rounded-[2rem] py-6 pl-16 pr-8 text-sm font-bold text-slate-700 focus:ring-4 ring-indigo-500/10 transition-all outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* 3. RESOURCE CARDS (Clean Premium Style) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
        <AnimatePresence>
          {filtered.map((item) => (
            <motion.div 
              key={item.id} 
              whileHover={{ y: -8 }}
              layout
              className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/30 group relative overflow-hidden"
            >
              {/* Icon & Category Tag */}
              <div className="flex justify-between items-start mb-8">
                <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform duration-500">
                  {item.category === "Link" ? <LinkIcon size={24} /> : <FileText size={24} />}
                </div>
                <span className="bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">
                  {item.category}
                </span>
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-black text-slate-800 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-10">
                Added: {item.date}
              </p>

              {/* Download/View Button */}
              <a 
                href={item.link} 
                target="_blank" 
                rel="noreferrer"
                className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all shadow-lg shadow-slate-900/10"
              >
                Access File <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <p className="text-slate-400 font-black uppercase text-xs tracking-widest">No matching resources found</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StudentResourceVault;