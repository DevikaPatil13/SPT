import React, { useState, useEffect, useCallback } from 'react';
// eslint-disable-next-line
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  Calendar, 
  ChevronRight, 
  RefreshCw, 
  Megaphone, 
  Bookmark, 
  ShieldCheck,
  Clock
} from 'lucide-react';

const StudentNoticeBoard = ({ userYear = "SY" }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [displayNotices, setDisplayNotices] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  // Teacher कडून आलेल्या नोटिस आणि सिस्टमच्या नोटिस एकत्र करणे
  const fetchNotices = useCallback(() => {
    // १. सिस्टमच्या डिफॉल्ट नोटिस (Optional)
    const systemNotices = [
      { 
        id: 'sys-1', 
        title: "Welcome to Student Portal", 
        category: "System", 
        date: "Jan 2026", 
        priority: "Normal", 
        desc: `You are currently viewing live updates for ${userYear} class.`, 
        gradient: "from-blue-500/10 to-indigo-500/10", 
        border: "border-blue-100", 
        isRead: false 
      }
    ];

    // २. LocalStorage मधून डेटा आणणे (Teacher ने पाठवलेला)
    // लक्षात ठेवा: Teacher याच Key ने (notices_SY) डेटा सेव्ह करतोय
    const rawData = localStorage.getItem(`notices_${userYear}`);
    const teacherNotices = rawData ? JSON.parse(rawData) : [];
    
    const combined = [...teacherNotices, ...systemNotices];

    // ३. फिल्टरिंग लॉजिक
    if (activeFilter === 'Unread') {
      setDisplayNotices(combined.filter(n => !n.isRead));
    } else if (activeFilter === 'Urgent') {
      setDisplayNotices(combined.filter(n => n.priority === 'Urgent'));
    } else {
      setDisplayNotices(combined);
    }
  }, [userYear, activeFilter]);

  useEffect(() => {
    setIsLoaded(true);
    fetchNotices();

    // घड्याळ अपडेट करण्यासाठी
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    // दुसऱ्या टॅबमधून (Teacher Panel) नोटीस आली की लगेच अपडेट होण्यासाठी
    window.addEventListener('storage', fetchNotices);
    
    return () => {
      clearInterval(timer);
      window.removeEventListener('storage', fetchNotices);
    };
  }, [fetchNotices]);

  if (!isLoaded) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="p-6 space-y-10 min-h-screen bg-[#fcfcfd]"
    >
      {/* --- PREMIUM HEADER SECTION --- */}
      <div className="relative p-12 rounded-[4rem] bg-slate-900 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full -mr-40 -mt-40"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-5 py-2 rounded-2xl text-emerald-400 text-[10px] font-black uppercase tracking-[0.4em] mb-6">
              <ShieldCheck size={14} /> Verified Student: {userYear}
            </div>
            <h1 className="text-6xl font-[1000] text-white tracking-tighter leading-none mb-4">
              Daily <span className="text-indigo-500 italic">Feed.</span>
            </h1>
            <p className="text-slate-400 font-mono text-xs tracking-widest uppercase">
              Live System Time: {currentTime}
            </p>
          </div>
          
          <div className="flex gap-6">
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              onClick={() => setActiveFilter('All')}
              className={`h-36 w-36 rounded-[3rem] border flex flex-col items-center justify-center transition-all ${activeFilter === 'All' ? 'bg-indigo-600 border-indigo-500 shadow-2xl shadow-indigo-600/40' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
            >
              <span className="text-4xl font-black text-white">{displayNotices.length}</span>
              <span className="text-[10px] font-black uppercase text-indigo-200 tracking-widest mt-2">Total</span>
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.05 }} 
              onClick={() => setActiveFilter('Urgent')}
              className={`h-36 w-36 rounded-[3rem] border flex flex-col items-center justify-center transition-all ${activeFilter === 'Urgent' ? 'bg-rose-500 border-rose-400 shadow-2xl shadow-rose-600/40' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
            >
              <Bell className="text-white mb-2" size={32} />
              <span className="text-[10px] font-black uppercase text-rose-100 tracking-widest">Urgent</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* --- NOTICES GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode='popLayout'>
          {displayNotices.length > 0 ? (
            displayNotices.map((notice) => (
              <motion.div 
                key={notice.id} 
                layout 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0, scale: 0.9 }}
                className={`group relative bg-white border-2 ${notice.border || 'border-slate-100'} p-10 rounded-[3.5rem] shadow-xl hover:shadow-2xl transition-all cursor-default`}
              >
                {/* Background Gradient Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${notice.gradient || 'from-slate-500/5 to-slate-200/5'} opacity-0 group-hover:opacity-100 transition-opacity rounded-[3.5rem]`} />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-8">
                    <span className="bg-slate-900 text-white px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest">
                      {notice.category}
                    </span>
                    <Bookmark className="text-slate-200 group-hover:text-slate-400 transition-colors cursor-pointer" size={20} />
                  </div>

                  <h3 className="text-3xl font-black text-slate-900 leading-[1.1] mb-4 group-hover:text-indigo-600 transition-colors">
                    {notice.title}
                  </h3>
                  <p className="text-slate-500 font-bold text-sm leading-relaxed mb-10 line-clamp-3">
                    {notice.desc}
                  </p>

                  <div className="flex items-center justify-between pt-8 border-t-2 border-slate-50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                        <Calendar size={16} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-900 uppercase leading-none">{notice.date}</p>
                        <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Released</p>
                      </div>
                    </div>
                    
                    <motion.button 
                      whileHover={{ x: 5 }} 
                      className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg group-hover:bg-indigo-600 transition-colors"
                    >
                      <ChevronRight size={24} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-32 bg-white rounded-[4rem] border-4 border-dashed border-slate-100 flex flex-col items-center justify-center">
              <Megaphone size={64} className="text-slate-200 mb-6" />
              <h2 className="text-2xl font-black text-slate-300 uppercase tracking-[0.2em]">No Active Notices</h2>
              <button 
                onClick={() => setActiveFilter('All')}
                className="mt-4 text-indigo-500 font-black uppercase text-xs hover:underline transition-all"
              >
                Reset Filter
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default StudentNoticeBoard;