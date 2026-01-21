import React, { useState, useEffect } from 'react';
// eslint-disable-next-line
import { motion, AnimatePresence } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { Send, Plus, Trash2, AlertTriangle, Info, Bell, Clock, Sparkles,Megaphone } from 'lucide-react';

const Broadcast = () => {
  const { selectedYear } = useOutletContext();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("Normal");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(`notices_${selectedYear}`) || '[]');
    setHistory(saved);
  }, [selectedYear]);

  const handleSend = () => {
    if (!title.trim() || !message.trim()) return alert("Enter details!");

    const newNotice = {
      id: Date.now(),
      title,
      desc: message, 
      category: "Academic",
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      priority: type,
      isRead: false,
      year: selectedYear,
      gradient: type === "Urgent" ? "from-rose-500/10 to-orange-500/10" : "from-emerald-500/10 to-teal-500/10",
      border: type === "Urgent" ? "border-rose-200" : "border-emerald-200",
      accent: type === "Urgent" ? "text-rose-600" : "text-emerald-600"
    };

    const updated = [newNotice, ...history];
    setHistory(updated);
    localStorage.setItem(`notices_${selectedYear}`, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
    setTitle(""); setMessage("");
  };

  const deleteNotice = (id) => {
    const f = history.filter(h => h.id !== id);
    setHistory(f);
    localStorage.setItem(`notices_${selectedYear}`, JSON.stringify(f));
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-[1000] text-slate-900 tracking-tight flex items-center gap-3">
            Broadcast <span className="text-emerald-500">Center.</span> <Sparkles className="text-emerald-400" />
          </h1>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em] mt-2">Targeting Class: <span className="text-slate-900">{selectedYear}</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Input Form */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"></div>
            <h3 className="font-black text-slate-800 uppercase text-[10px] tracking-[0.2em] mb-8 flex items-center gap-2">
              <Plus size={16} className="text-emerald-500" /> Compose Notice
            </h3>
            
            <div className="space-y-5">
              <div className="group">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Priority Level</label>
                <select value={type} onChange={(e) => setType(e.target.value)} className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-emerald-500/20 rounded-2xl text-xs font-bold outline-none transition-all">
                  <option value="Normal">Normal Announcement</option>
                  <option value="Urgent">Urgent Priority 🚨</option>
                </select>
              </div>

              <div className="group">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Heading</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Notice Title..." className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-emerald-500/20 rounded-2xl text-sm font-bold outline-none transition-all" />
              </div>

              <div className="group">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Content</label>
                <textarea rows="4" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type details..." className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-emerald-500/20 rounded-2xl text-sm font-bold outline-none transition-all resize-none" />
              </div>

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleSend} className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-slate-900/20">
                Dispatch Notice <Send size={16} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* History List */}
        <div className="lg:col-span-8 space-y-6">
          <h3 className="font-black text-slate-800 uppercase text-[10px] tracking-[0.2em] px-4 flex items-center gap-2">
            <Clock size={16} className="text-slate-400" /> Recent History
          </h3>
          
          <div className="space-y-4 max-h-[650px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence mode='popLayout'>
              {history.map((item) => (
                <motion.div key={item.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }} className={`group relative bg-white p-6 rounded-[2rem] border ${item.border} shadow-sm hover:shadow-xl transition-all`}>
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem]`} />
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="flex gap-5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.priority === 'Urgent' ? 'bg-rose-50' : 'bg-emerald-50'}`}>
                        {item.priority === 'Urgent' ? <AlertTriangle className="text-rose-500" size={24}/> : <Info className="text-emerald-500" size={24}/>}
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-black text-slate-900 text-lg tracking-tight">{item.title}</h4>
                          <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md ${item.priority === 'Urgent' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>{item.priority}</span>
                        </div>
                        <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                        <div className="flex items-center gap-4 mt-4">
                          <span className="text-[10px] font-black text-slate-400 flex items-center gap-1 uppercase tracking-widest"><Clock size={12}/> {item.time}</span>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.date}</span>
                        </div>
                      </div>
                    </div>
                    <motion.button whileHover={{ scale: 1.1, color: '#ef4444' }} onClick={() => deleteNotice(item.id)} className="p-3 text-slate-300 transition-colors">
                      <Trash2 size={18} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {history.length === 0 && (
              <div className="text-center py-20 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                <Megaphone size={40} className="mx-auto text-slate-200 mb-4" />
                <p className="text-slate-400 font-black uppercase text-xs tracking-widest">No Broadcasts sent yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
export default Broadcast;