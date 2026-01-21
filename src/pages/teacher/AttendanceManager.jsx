
import React, { useState } from 'react';
// eslint-disable-next-line
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

const AttendanceControl = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul Sharma", status: "Present" },
    { id: 2, name: "Priya Patil", status: "Present" },
    { id: 3, name: "Amit Verma", status: "Present" },
  ]);

  const toggleStatus = (id) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, status: s.status === "Present" ? "Absent" : "Present" } : s
    ));
  };

  const saveAttendance = () => {
    const fullLog = JSON.parse(localStorage.getItem('attendance_db') || '[]');
    
    // Check kara jar tya date chi attendance aadhi lavli aahe ka (overwrite logic)
    const filteredLog = fullLog.filter(entry => entry.date !== date);
    
    const newEntry = {
      date: date,
      records: students
    };

    const updatedLog = [...filteredLog, newEntry];
    localStorage.setItem('attendance_db', JSON.stringify(updatedLog));
    
    // 🔥 SYNC TRIGGER: Student Overview la update karnyathi
    window.dispatchEvent(new Event('storage'));
    alert(`Attendance for ${date} saved successfully!`);
  };

  return (
    <div className="p-6 bg-[#f8fafc] min-h-screen space-y-8">
      <div className="bg-[#111827] p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h1 className="text-4xl font-black italic tracking-tighter">Attendance <span className="text-emerald-500">Manager.</span></h1>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Daily Presence Tracking • SY BCA</p>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
            <Calendar size={20} className="ml-4 text-emerald-500" />
            <input 
              type="date" 
              className="bg-transparent text-white outline-none p-3 font-bold"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        {students.map((s) => (
          <motion.div key={s.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center font-black text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all text-xl">
                {s.name.charAt(0)}
              </div>
              <span className="font-black text-slate-800">{s.name}</span>
            </div>
            <button 
              onClick={() => toggleStatus(s.id)}
              className={`px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                s.status === "Present" 
                ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                : "bg-rose-50 text-rose-500 border border-rose-100"
              }`}
            >
              {s.status}
            </button>
          </motion.div>
        ))}
        <button 
          onClick={saveAttendance}
          className="w-full mt-10 py-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.3em] hover:bg-emerald-600 transition-all shadow-xl shadow-slate-200"
        >
          Submit Attendance Record
        </button>
      </div>
    </div>
  );
};

export default AttendanceControl;