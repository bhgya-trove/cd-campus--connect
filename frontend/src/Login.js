import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [role, setRole] = useState('student');

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-md overflow-hidden border border-slate-200">
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-8 text-center text-white">
          <h1 className="text-2xl font-black italic uppercase tracking-tighter">CD CAMPUS - CONNECT</h1>
          <p className="text-blue-200 text-xs mt-1 font-medium tracking-widest">GATEWAY TO EXCELLENCE</p>
        </div>

        <div className="flex bg-slate-50 border-b border-slate-100">
          {['student', 'faculty', 'alumni'].map((r) => (
            <button key={r} type="button" onClick={() => setRole(r)}
              className={`flex-1 py-4 text-xs font-black uppercase tracking-widest transition-all ${role === r ? 'text-blue-700 border-b-4 border-blue-700 bg-white' : 'text-slate-400 hover:text-slate-600'}`}>
              {r}
            </button>
          ))}
        </div>

        <form className="p-10 space-y-5" onSubmit={(e) => onLogin(e, role)}>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">{role === 'faculty' ? "Faculty ID" : "USN"}</label>
            <input type="text" placeholder="Enter ID" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
          </div>
          
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Email Address</label>
            <input type="email" placeholder="name@campus.edu" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Phone Number</label>
            <input type="tel" placeholder="+91 00000 00000" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
          </div>
          
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex justify-between items-center shadow-inner">
            <div className="bg-white px-4 py-2 rounded-lg font-mono font-bold text-blue-800 italic tracking-tighter border shadow-sm select-none">4Xp9Z</div>
            <input type="text" placeholder="Captcha" required className="w-28 p-2 text-sm border rounded-lg focus:ring-1 focus:ring-blue-400 outline-none" />
          </div>

          <button type="submit" className="w-full bg-blue-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-800 hover:-translate-y-0.5 transition-all uppercase tracking-widest text-sm">
            Sign In as {role}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;