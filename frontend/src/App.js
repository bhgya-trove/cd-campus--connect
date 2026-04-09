import React, { useState } from 'react';
import './App.css';
import Login from './Login';
import Dashboard from './Dashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('student');

  const handleLogin = (e, role) => {
    e.preventDefault();
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="App min-h-screen flex flex-col bg-slate-50">
      <div className="flex-grow">
        {isLoggedIn ? (
          <Dashboard role={userRole} onLogout={handleLogout} />
        ) : (
          <Login onLogin={handleLogin} />
        )}
      </div>

      {/* Credit Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-sm border-t border-slate-800">
        <p className="flex items-center justify-center gap-2">
          Engineered with <span className="text-red-500">❤️</span> by 
          <span className="text-blue-400 font-bold hover:text-white transition-colors">Akash</span> 
          & 
          <span className="text-blue-400 font-bold hover:text-white transition-colors">Bhagya</span>
        </p>
        <p className="text-[10px] mt-2 uppercase tracking-[0.2em] opacity-40">
          © 2026 CD Campus Connect Initiative
        </p>
      </footer>
    </div>
  );
}

export default App;