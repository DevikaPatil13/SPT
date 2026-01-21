import React, { useMemo, useEffect, useState } from 'react';
// eslint-disable-next-line
import { motion, AnimatePresence } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { 
  TrendingUp, Users, Clock, BookOpen, 
  ArrowUpRight, AlertCircle, Terminal, CheckCircle2
} from 'lucide-react';

// Data Component chya baher thevla mhanje dependency error yenar nahi
const BCA_BASE_DATA = {
  'FY': {
    'Semester 1': { students: 60, attendance: '94%', pending: 12, subjects: ['C-Programming', 'Maths', 'Office Automation'], avgGpa: '8.2' },
    'Semester 2': { students: 58, attendance: '88%', pending: 5, subjects: ['C++', 'DBMS', 'Web Tech'], avgGpa: '7.9' }
  },
  'SY': {
    'Semester 3': { students: 55, attendance: '85%', pending: 8, subjects: ['Data Structures', 'Python', 'Networking'], avgGpa: '7.5' },
    'Semester 4': { students: 55, attendance: '91%', pending: 3, subjects: ['Java', 'Software Eng.', 'OS'], avgGpa: '8.4' }
  },
  'TY': {
    'Semester 5': { students: 50, attendance: '78%', pending: 22, subjects: ['Android Dev', 'Cloud Computing', 'PHP'], avgGpa: '8.8' },
    'Semester 6': { students: 48, attendance: '95%', pending: 4, subjects: ['Python Adv', 'E-Commerce', 'Project Lab'], avgGpa: '9.2' }
  }
};

const TeacherDashboard = () => {
  const { selectedYear, selectedSem } = useOutletContext();
  const [liveStats, setLiveStats] = useState(null);

  useEffect(() => {
    const syncData = () => {
      const saved = localStorage.getItem('teacher_live_stats');
      if (saved) setLiveStats(JSON.parse(saved));
    };
    syncData();
    window.addEventListener('storage', syncData);
    return () => window.removeEventListener('storage', syncData);
  }, []);

  // Filter current data
  const currentData = useMemo(() => {
    const base = BCA_BASE_DATA[selectedYear]?.[selectedSem] || BCA_BASE_DATA['FY']['Semester 1'];
    if (liveStats && liveStats[selectedYear]?.[selectedSem]) {
      return { ...base, ...liveStats[selectedYear][selectedSem] };
    }
    return base;
  }, [selectedYear, selectedSem, liveStats]);

  const stats = [
    { label: 'Total Students', value: currentData.students, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Avg Attendance', value: currentData.attendance, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Pending Reviews', value: currentData.pending, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: 'Class GPA', value: currentData.avgGpa, icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-100' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 pb-10">
      
      {/* HEADER SECTION */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-emerald-500 text-white text-[10px] font-black rounded-full uppercase tracking-widest italic">Live Status</span>
            <span className="text-slate-400 font-bold text-[10px] uppercase tracking-widest flex items-center gap-1"><Terminal size={12}/> BCA {selectedYear} • {selectedSem}</span>
          </div>
          <h1 className="text-4xl font-[1000] text-slate-900 tracking-tighter">Teacher <span className="text-emerald-500">Dashboard.</span></h1>
        </div>
        <div className="flex -space-x-3">
          {[1,2,3,4].map(i => (
            <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-sm">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+selectedYear}`} alt="stud" />
            </div>
          ))}
          <div className="w-10 h-10 rounded-full border-4 border-white bg-emerald-500 flex items-center justify-center text-[10px] font-black text-white">+ {currentData.students - 4}</div>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode='wait'>
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label + selectedYear}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-white rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <stat.icon size={22} />
              </div>
              <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-[1000] text-slate-900 mt-1">{stat.value}</h3>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* SUBJECT PROGRESS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-emerald-900/10">
          <div className="flex justify-between items-center mb-10 relative z-10">
            <h2 className="text-2xl font-[1000] tracking-tight">Academic Progress</h2>
            <BookOpen className="text-emerald-500" />
          </div>
          <div className="space-y-8 relative z-10">
            {currentData.subjects.map((sub, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between items-center">
                  <p className="font-bold text-sm text-slate-300">{sub}</p>
                  <p className="text-[10px] font-black text-emerald-400">75% COMPLETE</p>
                </div>
                <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} transition={{ duration: 1 }} className="h-full bg-emerald-500" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm">
            <h3 className="font-black text-xs uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2"><AlertCircle size={16} className="text-orange-500" /> Action Required</h3>
            <div className="space-y-4 text-xs font-bold">
              <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 text-orange-900 uppercase tracking-tighter">{currentData.pending} Assignments Pending</div>
              <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 text-blue-900 uppercase tracking-tighter">1 Project Meeting Tomorrow</div>
            </div>
          </div>
          <button className="w-full py-5 bg-emerald-500 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-3">
            Gen Analytics <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TeacherDashboard;