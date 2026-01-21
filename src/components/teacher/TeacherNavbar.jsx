import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, Bell, Calendar, GraduationCap, 
  MessageSquare, CheckCircle2, Clock 
} from 'lucide-react';

const TeacherNavbar = ({ selectedYear, setSelectedYear, selectedSem, setSelectedSem }) => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, text: "New Java Query", link: "/teacher-dashboard/query-hub", icon: MessageSquare },
    { id: 2, text: "Attendance Ready", link: "/teacher-dashboard/attendance", icon: CheckCircle2 },
  ];

  return (
    <nav className="flex items-center justify-between mb-8 sticky top-0 bg-slate-50/80 backdrop-blur-md z-40 py-4 px-2 border-b border-slate-200">
      <div className="relative group flex-1 max-w-md ml-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input type="text" placeholder="Search..." className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-100 rounded-2xl text-xs font-bold outline-none shadow-sm focus:border-emerald-300 transition-all" />
      </div>

      <div className="flex items-center gap-3 mx-6">
        {/* Year Filter */}
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
          <GraduationCap size={16} className="text-emerald-500" />
          <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className="bg-transparent border-none text-[10px] font-black uppercase outline-none cursor-pointer">
            <option value="FY">FY</option><option value="SY">SY</option><option value="TY">TY</option>
          </select>
        </div>
        {/* Sem Filter */}
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
          <Calendar size={16} className="text-blue-500" />
          <select value={selectedSem} onChange={(e) => setSelectedSem(e.target.value)} className="bg-transparent border-none text-[10px] font-black uppercase outline-none cursor-pointer">
            {selectedYear === "FY" && <><option value="Semester 1">Sem 1</option><option value="Semester 2">Sem 2</option></>}
            {selectedYear === "SY" && <><option value="Semester 3">Sem 3</option><option value="Semester 4">Sem 4</option></>}
            {selectedYear === "TY" && <><option value="Semester 5">Sem 5</option><option value="Semester 6">Sem 6</option></>}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4 relative">
        <button onClick={() => setShowNotifications(!showNotifications)} className={`p-2.5 rounded-xl border ${showNotifications ? 'bg-emerald-500 text-white' : 'bg-white text-slate-400'}`}>
          <Bell size={20} />
        </button>
        {showNotifications && (
          <div className="absolute top-14 right-0 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 p-3 z-50">
            {notifications.map(n => (
              <div key={n.id} onClick={() => { navigate(n.link); setShowNotifications(false); }} className="p-3 hover:bg-slate-50 rounded-xl cursor-pointer flex gap-3 items-center">
                <n.icon size={14} className="text-emerald-500" />
                <span className="text-[10px] font-bold text-slate-700">{n.text}</span>
              </div>
            ))}
          </div>
        )}
        <div className="w-10 h-10 bg-slate-900 rounded-xl overflow-hidden border border-slate-200">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Professor" alt="avatar" />
        </div>
      </div>
    </nav>
  );
};

export default TeacherNavbar;