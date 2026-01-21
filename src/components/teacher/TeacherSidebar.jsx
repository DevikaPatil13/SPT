import React from 'react';
// eslint-disable-next-line
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Zap, LayoutDashboard, ClipboardCheck, FileUp, 
  Users, Megaphone, MessageSquare, BookOpen, Settings, LogOut 
} from 'lucide-react';

const TeacherSidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Paths ekda check karun ghe (App.jsx madhlya paths shi match pahijet)
  const menuItems = [
    { id: '', label: 'Overview', icon: LayoutDashboard },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
    { id: 'resources', label: 'Resource Vault', icon: FileUp },
    { id: 'roster', label: 'Class Roster', icon: Users },
    { id: 'broadcast', label: 'Announcements', icon: Megaphone },
    { id: 'query-hub', label: 'Queries', icon: MessageSquare },
    { id: 'assignments', label: 'Assignments', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <motion.aside 
      animate={{ width: isOpen ? 280 : 100 }}
      className="bg-[#0f172a] h-screen sticky top-0 flex flex-col p-6 z-50 shadow-2xl overflow-hidden"
    >
      {/* Logo Section - Toggle functionality */}
      <div 
        className="flex items-center gap-4 mb-12 px-2 cursor-pointer group" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/40 group-hover:scale-110 transition-transform">
          <Zap size={28} className="text-white" fill="white" />
        </div>
        {isOpen && (
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-[1000] text-white tracking-tighter uppercase"
          >
            Teacher<span className="text-emerald-500">Pro</span>
          </motion.h1>
        )}
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto custom-scrollbar pr-2">
        {menuItems.map((item) => {
          // Logic: Overview sathi fakt base path, bakichi sathi /id
          const currentPath = `/teacher-dashboard${item.id ? '/' + item.id : ''}`;
          const isActive = location.pathname === currentPath;
          
          return (
            <button
              key={item.id}
              onClick={() => navigate(currentPath)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group ${
                isActive 
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              <item.icon 
                size={22} 
                strokeWidth={isActive ? 2.5 : 2} 
                className={isActive ? 'scale-110' : 'group-hover:text-emerald-400 transition-colors'}
              />
              {isOpen && (
                <span className="font-bold text-sm tracking-wide whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout Section */}
      <div className="mt-auto pt-6 border-t border-slate-800">
        <button
          onClick={() => navigate('/logout')}
          className="w-full flex items-center gap-4 p-4 rounded-2xl text-red-400 hover:bg-red-500/10 transition-all duration-300 group"
        >
          <LogOut size={22} className="group-hover:translate-x-1 transition-transform" />
          {isOpen && <span className="font-black text-xs uppercase tracking-widest">Logout System</span>}
        </button>
      </div>
    </motion.aside>
  );
};

export default TeacherSidebar;