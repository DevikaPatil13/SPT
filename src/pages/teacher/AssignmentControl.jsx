import React, { useState, useEffect } from 'react';
// eslint-disable-next-line
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, X, ChevronRight, Star, Zap, Target, Save, 
  Award, Users, UserCircle2
} from 'lucide-react';

const AssignmentControl = () => {
  const [assignments, setAssignments] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  
  // FIXED: selectedTask cha vapar khali Modal madhe kela aahe
  const [selectedTask, setSelectedTask] = useState(null);

  const students = ["Rahul Sharma", "Priya Patil", "Amit Verma"];
  const [activeStudent, setActiveStudent] = useState("Rahul Sharma");

  const [perfStats, setPerfStats] = useState({
    cumulativeGpa: "8.45",
    creditsEarned: "112",
    classRank: "04",
    performanceStatus: "Top 5%"
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('assignments_SY') || '[]');
    setAssignments(saved);
    
    const savedStats = JSON.parse(localStorage.getItem(`perf_stats_${activeStudent.replace(' ', '_')}`));
    if (savedStats) {
        setPerfStats(savedStats);
    }
  }, [activeStudent]);

  const savePerfStats = () => {
    localStorage.setItem(`perf_stats_${activeStudent.replace(' ', '_')}`, JSON.stringify(perfStats));
    localStorage.setItem('student_perf_stats', JSON.stringify(perfStats)); 
    window.dispatchEvent(new Event('storage'));
    alert(`Analytics Pushed for ${activeStudent}!`);
  };

  const handleCreate = () => {
    if (!newTitle || !deadline) return alert("Fill all fields!");
    const newAssign = {
      id: Date.now(), title: newTitle, description, deadline,
      studentStatus: students.map((name, i) => ({ id: i, name, status: "Pending", grade: "-" }))
    };
    const updated = [newAssign, ...assignments];
    setAssignments(updated);
    localStorage.setItem('assignments_SY', JSON.stringify(updated));
    setNewTitle(""); setDeadline(""); setDescription("");
    window.dispatchEvent(new Event('storage'));
  };

  const updateGrade = (assignId, studentId, grade) => {
    const updated = assignments.map(a => {
      if (a.id === assignId) {
        const updatedStudents = a.studentStatus.map(s => 
          s.id === studentId ? { ...s, status: "Checked", grade: grade } : s
        );
        return { ...a, studentStatus: updatedStudents };
      }
      return a;
    });
    setAssignments(updated);
    localStorage.setItem('assignments_SY', JSON.stringify(updated));
    
    // UI Update sathi selectedTask pan update kara
    const currentTask = updated.find(t => t.id === assignId);
    setSelectedTask(currentTask);
    
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <div className="p-8 bg-[#f3f6f9] min-h-screen">
      
      {/* 🟢 TOP BAR */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 p-3 rounded-2xl text-white shadow-lg shadow-indigo-200">
            <Users size={24} />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-800">Control Hub</h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Select student to manage data</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200">
          <UserCircle2 size={20} className="text-indigo-500" />
          <select 
            value={activeStudent} 
            onChange={(e) => setActiveStudent(e.target.value)}
            className="bg-transparent font-black text-sm outline-none cursor-pointer text-slate-700 min-w-[150px]"
          >
            {students.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* 🔵 LEFT side */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="font-black text-slate-800 mb-6 flex items-center gap-2">Deploy New Task</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
               <input type="text" placeholder="Task Title" className="bg-slate-50 border-none rounded-xl px-5 py-4 font-bold text-sm outline-none focus:ring-2 ring-indigo-500/20" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
               <input type="date" className="bg-slate-50 border-none rounded-xl px-5 py-4 font-bold text-sm outline-none text-slate-500" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
            </div>
            <textarea placeholder="Describe instructions..." className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 font-medium text-sm outline-none h-24 mb-4" value={description} onChange={(e) => setDescription(e.target.value)} />
            <button onClick={handleCreate} className="w-full bg-slate-900 text-white py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-indigo-600 transition-all">Publish Assignment</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assignments.map(a => (
              <div key={a.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 group shadow-sm">
                <span className="text-[10px] font-black text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full uppercase">{a.deadline}</span>
                <h4 className="font-black text-slate-800 mt-4">{a.title}</h4>
                <button 
                  onClick={() => setSelectedTask(a)} 
                  className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 group-hover:text-indigo-600 transition-all"
                >
                  Grade Class <ChevronRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 🟣 RIGHT side */}
        <div className="lg:col-span-5">
           <div className="bg-[#0f172a] text-white p-10 rounded-[3.5rem] shadow-2xl sticky top-8 border border-white/5">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-black italic text-indigo-400">Sync <span className="text-white">Vault.</span></h3>
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">{activeStudent}</p>
                </div>
                <button onClick={savePerfStats} className="bg-indigo-500 p-4 rounded-2xl hover:scale-105 transition-all shadow-lg shadow-indigo-500/20">
                  <Save size={20} />
                </button>
              </div>

              <div className="space-y-6">
                {[
                  { id: 'cumulativeGpa', label: 'Current GPA', icon: <Star className="text-amber-400" size={16}/> },
                  { id: 'creditsEarned', label: 'Credits', icon: <Zap className="text-blue-400" size={16}/> },
                  { id: 'classRank', label: 'Class Rank', icon: <Target className="text-emerald-400" size={16}/> },
                  { id: 'performanceStatus', label: 'Status', icon: <Award className="text-rose-400" size={16}/> }
                ].map((field) => (
                  <div key={field.id} className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2 ml-1">
                      {field.icon} {field.label}
                    </label>
                    <input 
                      type="text" 
                      value={perfStats[field.id]} 
                      onChange={(e) => setPerfStats({...perfStats, [field.id]: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl font-bold text-white outline-none focus:border-indigo-500/50 transition-all"
                    />
                  </div>
                ))}
              </div>
           </div>
        </div>
      </div>

      {/* 🟡 MODAL: Grading (SelectedTask vaprun error solve kelye) */}
      <AnimatePresence>
        {selectedTask && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white w-full max-w-2xl rounded-[3rem] p-10 shadow-2xl">
              <div className="flex justify-between items-center mb-8 border-b pb-6">
                <h2 className="text-2xl font-black text-slate-800">Grades for {selectedTask.title}</h2>
                <button onClick={() => setSelectedTask(null)} className="text-slate-400 hover:text-red-500 transition-colors"><X /></button>
              </div>
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {selectedTask.studentStatus.map(s => (
                  <div key={s.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="font-black text-slate-700">{s.name}</span>
                    <div className="flex gap-2">
                      {s.status === 'Pending' ? (
                        ['A+', 'A', 'B', 'C'].map(g => (
                          <button 
                            key={g} 
                            onClick={() => updateGrade(selectedTask.id, s.id, g)} 
                            className="bg-white border border-slate-200 w-11 h-11 rounded-xl text-xs font-black hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm"
                          >
                            {g}
                          </button>
                        ))
                      ) : (
                        <span className="bg-slate-900 text-white px-5 py-2 rounded-xl font-black text-sm">{s.grade}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AssignmentControl;