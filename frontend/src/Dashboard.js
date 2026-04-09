import React, { useState } from 'react';

const Dashboard = ({ role, onLogout }) => {
  const [activeModule, setActiveModule] = useState('home');

  const menuItems = {
    student: ["Attendance", "View Grades", "Course Materials", "Pay Fees", "Library"],
    faculty: ["Mark Attendance", "Upload Assignments", "Student List", "Internal Marks", "Profile"],
    alumni: ["Skill Tracking", "Job Alerts", "Resume Builder", "Placement Analytics", "Events"]
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic">
            {activeModule === 'home' ? `PORTAL: ${role.toUpperCase()}` : activeModule.toUpperCase()}
          </h2>
          <p className="text-slate-500 font-medium">Welcome back to the Campus Connect Ecosystem.</p>
        </div>
        <div className="flex gap-3">
          {activeModule !== 'home' && (
            <button onClick={() => setActiveModule('home')} className="px-6 py-2.5 bg-white text-blue-600 font-bold rounded-xl border border-blue-100 hover:bg-blue-50 transition shadow-sm">
              ← MENU
            </button>
          )}
          <button onClick={onLogout} className="px-6 py-2.5 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition border border-red-100 shadow-sm">
            LOGOUT
          </button>
        </div>
      </div>

      {activeModule === 'home' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems[role].map((item) => (
            <div 
              key={item} 
              onClick={() => setActiveModule(item)}
              className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-blue-500 hover:shadow-2xl hover:-translate-y-1 cursor-pointer transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-50 rounded-bl-full -mr-10 -mt-10 group-hover:bg-blue-600 transition-colors"></div>
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform relative z-10">📁</div>
              <h3 className="font-black text-slate-800 text-lg relative z-10">{item}</h3>
              <p className="text-xs text-slate-400 mt-2 font-bold tracking-wider relative z-10">LAUNCH MODULE</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-20 rounded-[3rem] border-2 border-dashed border-slate-200 text-center shadow-inner">
          <div className="text-6xl mb-6 animate-bounce">⚡</div>
          <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">{activeModule}</h3>
          <p className="text-slate-400 mt-3 font-medium max-w-sm mx-auto">
            This module is currently being engineered by <span className="text-blue-500 font-bold">Akash & Bhagya</span>. Database connection pending.
          </p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;