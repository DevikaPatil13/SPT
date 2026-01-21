// eslint-disable-next-line
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  Calendar, CheckCircle2, XCircle, Clock, AlertTriangle, 
  BarChart3, Search, Download, Filter
} from 'lucide-react';

const Attendance = () => {
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({ avg: 0, present: 0, absent: 0 });
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchAttendance = () => {
      const db = JSON.parse(localStorage.getItem('attendance_db') || '[]');
      
      // Rahul Sharma cha data filter karne
      const myLogs = db.map(entry => {
        const record = entry.records.find(r => r.name === "Rahul Sharma");
        return {
          date: entry.date,
          status: record ? record.status : "N/A",
          subject: "BCA Core SY" // General subject kiva dynamic
        };
      }).reverse(); // Latest first

      const presentCount = myLogs.filter(l => l.status === "Present").length;
      const total = myLogs.length;
      
      setLogs(myLogs);
      setStats({
        avg: total > 0 ? Math.round((presentCount / total) * 100) : 0,
        present: presentCount,
        absent: total - presentCount
      });
    };

    fetchAttendance();
    window.addEventListener('storage', fetchAttendance);
    return () => window.removeEventListener('storage', fetchAttendance);
  }, []);

  const filteredLogs = filter === 'All' ? logs : logs.filter(l => l.status === filter);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10 pb-20 px-2">
      
      {/* HEADER SECTION */}
      <div className="bg-slate-900 rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2">
            <h1 className="text-5xl font-black tracking-tighter italic">Attendance <span className="text-indigo-400">Hub.</span></h1>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em]">Student ID: SY-BCA-2026</p>
          </div>
          
          <div className="flex gap-6 bg-white/5 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10">
            <div className="text-center pr-6 border-r border-white/10">
              <p className="text-3xl font-black text-emerald-400">{stats.avg}%</p>
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Aggregate</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-black text-rose-400">{stats.absent}</p>
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Absents</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 blur-[100px] rounded-full" />
      </div>

      {/* DAILY LOGS */}
      <div className="bg-white rounded-[3.5rem] p-10 border border-slate-100 shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h3 className="text-2xl font-black flex items-center gap-3 tracking-tight">
            <Clock className="text-indigo-600" /> Recent Activity Log
          </h3>
          <div className="flex bg-slate-100 p-1.5 rounded-2xl">
            {['All', 'Present', 'Absent'].map(f => (
              <button 
                key={f} 
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${filter === f ? 'bg-white shadow-md text-indigo-600' : 'text-slate-400'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <AnimatePresence>
            {filteredLogs.map((log, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between p-6 rounded-[2rem] border border-slate-50 hover:bg-slate-50/50 transition-colors"
              >
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${log.status === 'Present' ? 'bg-emerald-50 text-emerald-500' : 'bg-rose-50 text-rose-500'}`}>
                    {log.status === 'Present' ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 text-lg tracking-tight">{log.subject}</h4>
                    <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase">
                      <Calendar size={12} /> {log.date}
                    </div>
                  </div>
                </div>
                <div className={`px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest ${
                  log.status === 'Present' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-500 border border-rose-100'
                }`}>
                  {log.status}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default Attendance;