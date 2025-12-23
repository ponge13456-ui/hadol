
import React, { useState, useCallback } from 'react';
import { AuthService } from './services/AuthService';
import { SpinService } from './services/SpinService';
import { User, UserRole, SpinOutcome } from './types';
import { db } from './database';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    username: 'john_doe',
    password: 'password123',
    email: 'john@example.com',
    mobile: '9876543210'
  });

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 19)]);
  };

  const handleRegister = () => {
    try {
      const user = AuthService.registerUser(
        formData.username,
        formData.email,
        formData.mobile,
        formData.password,
        UserRole.CUSTOMER
      );
      addLog(`Registered user: ${user.username}`);
    } catch (e: any) {
      addLog(`Registration Error: ${e.message}`);
    }
  };

  const handleLogin = () => {
    try {
      const { user } = AuthService.loginUser(formData.username, formData.password);
      setCurrentUser(user);
      addLog(`Logged in as: ${user.username} (Role: ${user.role})`);
    } catch (e: any) {
      addLog(`Login Error: ${e.message}`);
    }
  };

  const handleSpin = () => {
    if (!currentUser) return addLog('Login first to spin');
    try {
      const result = SpinService.spinWheel(currentUser);
      addLog(`Spin Result: ${result}. Remaining: ${currentUser.spinsLeft}`);
      setCurrentUser({ ...currentUser }); // Trigger re-render
    } catch (e: any) {
      addLog(`Spin Error: ${e.message}`);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    addLog('Logged out');
  };

  return (
    <div className="min-h-screen p-6 font-mono">
      <header className="mb-8 border-b border-slate-700 pb-4">
        <h1 className="text-3xl font-bold text-sky-400">Influencer App - Backend Core</h1>
        <p className="text-slate-400 mt-2 italic">Logic-only simulator & service explorer</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Actions Pane */}
        <section className="space-y-6">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
            <h2 className="text-xl font-semibold mb-4 text-sky-300">Auth Service</h2>
            <div className="space-y-3">
              <input 
                className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-sm" 
                placeholder="Username" 
                value={formData.username}
                onChange={e => setFormData({...formData, username: e.target.value})}
              />
              <input 
                className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-sm" 
                placeholder="Email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
              <input 
                className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-sm" 
                type="password" 
                placeholder="Password" 
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
              <div className="flex gap-2">
                <button 
                  onClick={handleRegister}
                  className="bg-sky-600 hover:bg-sky-700 px-4 py-2 rounded font-bold text-sm transition-colors"
                >
                  Register Customer
                </button>
                <button 
                  onClick={handleLogin}
                  className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded font-bold text-sm transition-colors"
                >
                  Login
                </button>
                <button 
                  onClick={handleLogout}
                  className="bg-slate-600 hover:bg-slate-700 px-4 py-2 rounded font-bold text-sm transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
            <h2 className="text-xl font-semibold mb-4 text-sky-300">Promotional Service</h2>
            <div className="flex items-center justify-between bg-slate-900 p-4 rounded border border-slate-700 mb-4">
              <div>
                <p className="text-xs text-slate-500 uppercase">Spins Remaining</p>
                <p className="text-2xl font-bold">{currentUser ? currentUser.spinsLeft : 0}</p>
              </div>
              <button 
                onClick={handleSpin}
                disabled={!currentUser || currentUser.spinsLeft === 0}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 px-6 py-2 rounded-full font-bold shadow-lg shadow-indigo-500/20"
              >
                SPIN WHEEL
              </button>
            </div>
            
            <h3 className="text-sm font-bold text-slate-400 mb-2">Rewards Won:</h3>
            <ul className="space-y-1">
              {currentUser?.spinResults.map((res, i) => (
                <li key={i} className="text-xs bg-slate-700/50 p-2 rounded border border-slate-600">
                  🎁 {res}
                </li>
              ))}
              {(!currentUser || currentUser.spinResults.length === 0) && (
                <li className="text-xs text-slate-600">No rewards yet...</li>
              )}
            </ul>
          </div>
        </section>

        {/* Console / Log Pane */}
        <section className="flex flex-col h-[600px]">
          <div className="bg-slate-950 flex-1 rounded-xl border border-slate-800 p-4 font-mono overflow-y-auto shadow-inner">
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-slate-500">BACKEND LOGS</span>
              <button onClick={() => setLogs([])} className="text-[10px] text-slate-600 hover:text-slate-400">CLEAR</button>
            </div>
            <div className="space-y-2">
              {logs.map((log, i) => (
                <div key={i} className="text-sm border-l-2 border-slate-700 pl-2 text-slate-300 hover:text-white transition-colors">
                  {log}
                </div>
              ))}
              {logs.length === 0 && <div className="text-slate-700 text-sm">Waiting for actions...</div>}
            </div>
          </div>

          <div className="mt-4 bg-slate-800 p-4 rounded-xl border border-slate-700">
            <h3 className="text-xs font-bold text-slate-500 uppercase mb-2">Internal State</h3>
            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400">
              <div className="bg-slate-900 p-2 rounded">Users in DB: {Array.from(db.users.keys()).length}</div>
              <div className="bg-slate-900 p-2 rounded">Active Sessions: {Array.from(db.sessions.keys()).length}</div>
              <div className="bg-slate-900 p-2 rounded">Total Videos: {db.videos.length}</div>
              <div className="bg-slate-900 p-2 rounded">Total Apps: {db.applications.length}</div>
            </div>
          </div>
        </section>
      </div>

      <footer className="mt-8 text-center text-slate-600 text-xs">
        <p>This UI is for simulation purposes. The core logic resides in <code>services/*.ts</code></p>
      </footer>
    </div>
  );
};

export default App;
