// eslint-disable-next-line
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { 
  Star, Clock, BookOpen, CheckCircle2, Zap, AlertCircle, ArrowRight, Activity
} from 'lucide-react';

const Overview = () => {
  const navigate = useNavigate(); 
  const [attendancePercent, setAttendancePercent] = useState(0);
  const [todayStatus, setTodayStatus] = useState("Not Marked");
  const [taskStats, setTaskStats] = useState({ total: 0, completed: 0 });
  const [avgGpa, setAvgGpa] = useState("0.0");
  const [upcomingTasks, setUpcomingTasks] = useState([]);
  const [activeView, setActiveView] = useState('semester');
  const [chartData, setChartData] = useState([
    { name: 'Sem 1', gpa: 7.2 }, { name: 'Sem 2', gpa: 7.8 },
    { name: 'Sem 3', gpa: 8.5 }, { name: 'Sem 4', gpa: 0.0 },
  ]);

  useEffect(() => {
    const fetchData = () => {
      // 1. ATTENDANCE SYNC
      const attDb = JSON.parse(localStorage.getItem('attendance_db') || '[]');
      if (attDb.length > 0) {
        let present = 0;
        const today = new Date().toISOString().split('T')[0];
        const todayRecord = attDb.find(d => d.date === today);
        const myTodayRecord = todayRecord?.records.find(r => r.name === "Rahul Sharma");
        setTodayStatus(myTodayRecord ? myTodayRecord.status : "Pending");

        attDb.forEach(day => {
          if (day.records.find(r => r.name === "Rahul Sharma")?.status === "Present") present++;
        });
        setAttendancePercent(Math.round((present / attDb.length) * 100));
      }

      // 2. ASSIGNMENTS & GPA SYNC
      const assignDb = JSON.parse(localStorage.getItem('assignments_SY') || '[]');
      const myAssignments = assignDb.map(task => ({
        ...task,
        myData: task.studentStatus?.find(s => s.name === "Rahul Sharma") || { status: "Pending", grade: "-" }
      }));

      const completed = myAssignments.filter(a => a.myData.status === "Checked").length;
      setTaskStats({ total: myAssignments.length, completed: completed });

      const gradeMap = { "A+": 10, "A": 9, "B": 8, "C": 7, "-": 0 };
      const gradedOnes = myAssignments.filter(a => a.myData.grade !== "-");
      
      if (gradedOnes.length > 0) {
        const sum = gradedOnes.reduce((acc, curr) => acc + gradeMap[curr.myData.grade], 0);
        const currentSemGpa = parseFloat((sum / gradedOnes.length).toFixed(2));
        setAvgGpa(currentSemGpa.toString());
        setChartData(prev => prev.map(item => item.name === 'Sem 4' ? { ...item, gpa: currentSemGpa } : item));
      }

      setUpcomingTasks(myAssignments.filter(a => a.myData.status === "Pending").slice(0, 3));
    };

    fetchData();
    window.addEventListener('storage', fetchData);
    return () => window.removeEventListener('storage', fetchData);
  }, []);

  const stats = [
    { label: 'Completed Tasks', value: taskStats.completed, sub: `Out of ${taskStats.total}`, icon: <CheckCircle2 size={20}/>, color: 'text-emerald-500' },
    { label: 'Avg. GPA', value: avgGpa, sub: 'Real-time Sync', icon: <Star size={20}/>, color: 'text-amber-500' },
    { label: 'Attendance', value: `${attendancePercent}%`, sub: 'Overall Presence', icon: <Clock size={20}/>, color: 'text-indigo-600' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-10 px-4">
      
      {/* 1. BALANCED HERO & SIDE CARD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative overflow-hidden bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-xl">
          <div className="relative z-10">
            <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10 flex items-center gap-2 w-fit">
              <Zap size={12} className="fill-current" /> System Synced
            </span>
            <h2 className="text-5xl font-black mt-6 leading-tight tracking-tighter">
              Welcome back, <br /> <span className="text-emerald-400">Rahul Sharma.</span>
            </h2>
            <p className="mt-4 text-slate-400 text-sm font-medium">BCA Second Year • Semester 4</p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[80px] rounded-full" />
        </div>

        {/* Sync Side Card */}
        <div className="bg-slate-900 rounded-[2.5rem] p-8 border border-white/5 shadow-xl flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent" />
          <div className="relative z-10 text-center">
            <div className="relative inline-flex items-center justify-center mb-4">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="54" stroke="rgba(255,255,255,0.05)" strokeWidth="10" fill="transparent" />
                <motion.circle 
                  cx="64" cy="64" r="54" stroke="#10b981" strokeWidth="10" fill="transparent" 
                  strokeDasharray={339} 
                  initial={{ strokeDashoffset: 339 }} 
                  animate={{ strokeDashoffset: 339 - (339 * attendancePercent) / 100 }} 
                  transition={{ duration: 2 }} 
                  strokeLinecap="round" 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-white">{attendancePercent}%</span>
              </div>
            </div>
            <div className={`py-2 px-4 rounded-xl border font-bold text-[9px] uppercase tracking-widest ${
              todayStatus === 'Present' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
            }`}>
              Today: {todayStatus}
            </div>
          </div>
        </div>
      </div>

      {/* 2. STAT CARDS (Standard Size) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div key={i} whileHover={{ y: -5 }} className="p-6 bg-white rounded-[2rem] border border-slate-100 shadow-sm group">
            <div className={`w-12 h-12 bg-slate-50 ${stat.color} rounded-2xl flex items-center justify-center mb-4 group-hover:bg-slate-900 group-hover:text-white transition-all`}>
              {stat.icon}
            </div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-wider">{stat.label}</p>
            <h3 className="text-3xl font-black text-slate-900 mt-1">{stat.value}</h3>
            <p className="text-[10px] font-bold text-slate-400 mt-2 italic">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* 3. PERFORMANCE TREND */}
      <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-lg">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tighter">Performance Trend</h3>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">GPA Analysis</p>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {['semester', 'yearly'].map(view => (
              <button key={view} onClick={() => setActiveView(view)} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${activeView === view ? 'bg-white shadow text-indigo-600' : 'text-slate-400'}`}>
                {view}
              </button>
            ))}
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
              <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
              <Tooltip contentStyle={{borderRadius: '15px', border: 'none', boxShadow: '0 10px 20px rgba(0,0,0,0.05)'}} />
              <Area type="monotone" dataKey="gpa" stroke="#6366f1" strokeWidth={4} fill="url(#colorGpa)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4. DEADLINES */}
      <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black text-slate-900 tracking-tighter">Live Deadlines</h3>
          <button onClick={() => navigate('/student-dashboard/assignments')} className="text-[10px] font-black uppercase text-indigo-600 flex items-center gap-2">
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {upcomingTasks.length > 0 ? upcomingTasks.map((task, i) => (
            <div key={i} className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-white rounded-lg shadow-sm text-rose-500"><AlertCircle size={16} /></div>
                <span className="text-[9px] font-black text-slate-400 uppercase">{task.deadline}</span>
              </div>
              <h4 className="text-lg font-black text-slate-800 leading-tight mb-1">{task.title}</h4>
              <p className="text-slate-400 text-[10px] font-medium">{task.subject}</p>
            </div>
          )) : (
            <div className="col-span-3 py-6 text-center text-slate-400 text-sm font-bold italic">No pending assignments.</div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Overview;