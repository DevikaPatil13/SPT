
import React, { useState, useEffect } from 'react';
// eslint-disable-next-line
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award, CheckCircle, Search, TrendingUp, ShieldCheck } from 'lucide-react';

const AcademicRecords = () => {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const syncData = () => {
      // Direct Teacher chya data madhun sync
      const allData = JSON.parse(localStorage.getItem('assignments_SY') || '[]');
      
      // Logic: Fakt Checked assignments dakhva (Grade History sathi)
      const myGrades = allData.filter(task => {
        const studentInfo = task.studentStatus?.find(s => s.name === "Rahul Sharma");
        return studentInfo?.status === "Checked";
      }).map(task => {
        const studentInfo = task.studentStatus?.find(s => s.name === "Rahul Sharma");
        return {
          id: task.id,
          title: task.title,
          grade: studentInfo.grade,
          date: task.postedOn || task.deadline // Posted date dakhvne better vatte
        };
      });

      setRecords(myGrades);
    };

    syncData();
    window.addEventListener('storage', syncData);
    return () => window.removeEventListener('storage', syncData);
  }, []);

  return (
    <div className="p-6 bg-[#f8fafc] min-h-screen space-y-10">
      
      {/* 👑 PREMIUM DARK HEADER (Exactly matching Grade History) */}
      <motion.div initial={{y:-20}} animate={{y:0}} className="relative p-12 bg-slate-900 rounded-[3.5rem] overflow-hidden shadow-2xl">
         <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-indigo-400 font-black text-[10px] uppercase tracking-[0.3em]">
                   <ShieldCheck size={14}/> Certified Transcripts
                </div>
                <h1 className="text-5xl font-black text-white tracking-tighter leading-none">Academic <span className="text-indigo-500 italic">Records.</span></h1>
                <p className="text-slate-400 font-medium max-w-sm">Verified record of your handwritten submissions and professor evaluations.</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl px-10 py-8 rounded-[2.5rem] border border-white/10 text-center">
                <p className="text-4xl font-black text-indigo-400">9.05</p>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">Aggregate CGPA</p>
            </div>
         </div>
         <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/20 blur-[100px] rounded-full" />
      </motion.div>

      {/* 📑 RECORDS LIST */}
      <div className="space-y-4 max-w-5xl mx-auto">
        <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-6 mb-6">Evaluation History</h2>
        
        <AnimatePresence>
          {records.length > 0 ? (
            records.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-slate-900 text-indigo-400 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                    <Award size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-slate-800 tracking-tight">{item.title}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Released: {item.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="hidden md:block text-right">
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Status</p>
                     <p className="text-xs font-black text-emerald-500 flex items-center gap-1 justify-end">
                       <CheckCircle size={12}/> Verified
                     </p>
                  </div>
                  <div className="w-16 h-16 bg-slate-900 rounded-[1.5rem] flex flex-col items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <span className="text-[8px] font-black text-indigo-400 uppercase">Grade</span>
                    <span className="text-xl font-black text-white italic">{item.grade}</span>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="bg-white p-24 rounded-[3.5rem] text-center border-2 border-dashed border-slate-100">
              <TrendingUp size={48} className="mx-auto text-slate-200 mb-4" />
              <p className="text-slate-400 font-bold text-sm">No academic records have been verified yet.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AcademicRecords;