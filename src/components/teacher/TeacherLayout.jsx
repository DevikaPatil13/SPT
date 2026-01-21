import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import TeacherSidebar from './TeacherSidebar';
import TeacherNavbar from './TeacherNavbar';

const TeacherLayout = () => {
  const [selectedYear, setSelectedYear] = useState('SY');
  const [selectedSem, setSelectedSem] = useState('Semester 4');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <TeacherSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <TeacherNavbar 
          selectedYear={selectedYear} 
          setSelectedYear={setSelectedYear}
          selectedSem={selectedSem}
          setSelectedSem={setSelectedSem}
        />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {/* Hya 'context' mule pratyek page la (Dashboard, Attendance) 
                kalel ki konta Year/Sem select kela aahe. */}
            <Outlet context={{ selectedYear, selectedSem }} /> 
          </div>
        </main>
      </div>
    </div>
  );
};

export default TeacherLayout;