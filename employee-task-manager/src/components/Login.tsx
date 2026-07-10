import React, { useState } from 'react';
import { ShieldAlert, User, Lock, ArrowRight, Briefcase, KeyRound, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Employee, LoggedInUser } from '../types';

interface LoginProps {
  employees: Employee[];
  onLogin: (user: LoggedInUser) => void;
}

export default function Login({ employees, onLogin }: LoginProps) {
  const [activeTab, setActiveTab] = useState<'admin' | 'employee'>('employee');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [employeePassword, setEmployeePassword] = useState('');
  const [error, setError] = useState('');

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!adminEmail || !adminPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (adminEmail === 'admin@company.com' && adminPassword === 'admin123') {
      onLogin({ role: 'admin', email: adminEmail });
    } else {
      setError('Invalid admin credentials. Use admin@company.com / admin123');
    }
  };

  const handleEmployeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!employeeId || !employeePassword) {
      setError('Please fill in all fields.');
      return;
    }

    const validId = employeeId.trim().toUpperCase();
    const emp = employees.find(e => e.id.toUpperCase() === validId);

    if (emp) {
      onLogin({ role: 'employee', employeeId: emp.id });
    } else {
      setError(`Employee ID "${employeeId}" not found. Try one of the quick presets below!`);
    }
  };

  const handleQuickLogin = (role: 'admin' | 'employee', val: string) => {
    setError('');
    if (role === 'admin') {
      setAdminEmail('admin@company.com');
      setAdminPassword('admin123');
      setActiveTab('admin');
      onLogin({ role: 'admin', email: 'admin@company.com' });
    } else {
      setEmployeeId(val);
      setEmployeePassword('password');
      setActiveTab('employee');
      onLogin({ role: 'employee', employeeId: val });
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 text-white relative overflow-hidden font-sans p-4">
      {/* Animated Mesh Background Elements from Reference Design */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-indigo-500/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4 shadow-lg backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <span className="text-xs font-semibold text-purple-200 uppercase tracking-widest font-mono">Workspace Suite</span>
          </div>
          <h1 id="app-title" className="text-3xl font-extrabold text-white tracking-tight font-display">
            Employee Task Manager
          </h1>
          <p className="text-white/60 mt-2 text-sm max-w-xs mx-auto">
            Review live workloads, allocate key objectives, and track development in real-time.
          </p>
        </div>

        {/* Login Main Card with Frosted Glassmorphism */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Tabs */}
          <div className="flex border-b border-white/5 bg-white/2 p-1">
            <button
              id="tab-employee-login"
              type="button"
              onClick={() => { setActiveTab('employee'); setError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === 'employee'
                  ? 'bg-white/10 text-white shadow-xs border border-white/10'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <User className="w-4 h-4 text-purple-300" />
              Employee Portal
            </button>
            <button
              id="tab-admin-login"
              type="button"
              onClick={() => { setActiveTab('admin'); setError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-white/10 text-white shadow-xs border border-white/10'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-indigo-300" />
              Admin Section
            </button>
          </div>

          <div className="p-6">
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-4 p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-start gap-2 text-rose-200 text-xs"
              >
                <div className="font-bold shrink-0">Error:</div>
                <div>{error}</div>
              </motion.div>
            )}

            {activeTab === 'employee' ? (
              /* Employee Login Form */
              <form onSubmit={handleEmployeeSubmit} className="space-y-4">
                <div>
                  <label htmlFor="employee-id" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                    Employee ID
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <Briefcase className="w-4.5 h-4.5" />
                    </div>
                    <input
                      id="employee-id"
                      type="text"
                      value={employeeId}
                      onChange={(e) => setEmployeeId(e.target.value)}
                      placeholder="e.g. EMP-2041"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 focus:bg-white/10 transition-all font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="employee-password" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <Lock className="w-4.5 h-4.5" />
                    </div>
                    <input
                      id="employee-password"
                      type="password"
                      value={employeePassword}
                      onChange={(e) => setEmployeePassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 focus:bg-white/10 transition-all"
                    />
                  </div>
                  <span className="block mt-1.5 text-[11px] text-white/40 italic">
                    Note: For testing, use any password.
                  </span>
                </div>

                <button
                  id="btn-employee-submit"
                  type="submit"
                  className="w-full mt-2 flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl text-sm shadow-lg shadow-indigo-500/10 border border-white/10 hover:border-white/20 transition-all cursor-pointer group"
                >
                  Access Employee Workspace
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            ) : (
              /* Admin Login Form */
              <form onSubmit={handleAdminSubmit} className="space-y-4">
                <div>
                  <label htmlFor="admin-email" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                    Admin Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <User className="w-4.5 h-4.5" />
                    </div>
                    <input
                      id="admin-email"
                      type="email"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="admin@company.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 focus:bg-white/10 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="admin-password" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                    Admin Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <Lock className="w-4.5 h-4.5" />
                    </div>
                    <input
                      id="admin-password"
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 focus:bg-white/10 transition-all"
                    />
                  </div>
                </div>

                <button
                  id="btn-admin-submit"
                  type="submit"
                  className="w-full mt-2 flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold rounded-xl text-sm shadow-lg shadow-indigo-500/10 border border-white/10 hover:border-white/20 transition-all cursor-pointer group"
                >
                  Enter Administrative Console
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </div>
        </motion.div>

        {/* Demo Credentials Quick-Select Helper in Frosted Theme */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/60 text-xs font-mono mb-3">
            <KeyRound className="w-3.5 h-3.5 text-purple-400" />
            <span>Interactive Demo Shortcuts</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-left">
            <button
              id="quick-login-admin"
              type="button"
              onClick={() => handleQuickLogin('admin', '')}
              className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-left transition-all cursor-pointer group text-xs text-white"
            >
              <div className="font-bold flex items-center justify-between">
                <span>Admin Demo</span>
                <span className="px-1 text-[9px] bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 rounded font-bold font-mono">ADMIN</span>
              </div>
              <div className="text-[10px] text-white/50 mt-1 truncate">admin@company.com</div>
              <div className="text-[10px] text-white/40 font-mono mt-0.5">Pass: admin123</div>
            </button>

            <div className="relative group">
              <div className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-left transition-all text-xs text-white">
                <div className="font-bold flex items-center justify-between">
                  <span>Employee Demo</span>
                  <span className="px-1 text-[9px] bg-purple-500/20 border border-purple-500/30 text-purple-300 rounded font-bold font-mono">STAFF</span>
                </div>
                {/* Employee Selector Quick List */}
                <div className="mt-1.5 space-y-1">
                  {employees.slice(0, 2).map((emp) => (
                    <button
                      id={`quick-login-${emp.id}`}
                      key={emp.id}
                      type="button"
                      onClick={() => handleQuickLogin('employee', emp.id)}
                      className="w-full text-left truncate hover:text-purple-300 text-[10px] font-semibold text-white/60 flex items-center gap-1.5 cursor-pointer"
                    >
                      <img src={emp.avatar} alt={emp.name} className="w-4 h-4 rounded-full object-cover shrink-0 border border-white/20" />
                      <span className="truncate">{emp.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Bottom Secure Label from Reference Design */}
        <div className="text-center mt-8 text-[10px] text-white/20 uppercase tracking-widest font-mono">
          Secured Administrative Task Gateway • Session: Ready
        </div>
      </div>
    </div>
  );
}
