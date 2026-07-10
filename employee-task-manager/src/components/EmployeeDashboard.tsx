import React, { useState } from 'react';
import {
  LogOut, Search, CheckCircle2, Clock, Calendar, Check,
  AlertTriangle, Sparkles, Smile, Briefcase, Mail, Building
} from 'lucide-react';
import { motion } from 'motion/react';
import { Employee, Task } from '../types';

interface EmployeeDashboardProps {
  employee: Employee;
  tasks: Task[];
  onLogout: () => void;
  onToggleTask: (taskId: string) => void;
}

export default function EmployeeDashboard({
  employee,
  tasks,
  onLogout,
  onToggleTask
}: EmployeeDashboardProps) {
  // Search & Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Filter tasks for this specific employee
  const myTasks = tasks.filter(task => task.assignedTo === employee.id);

  // Metrics
  const totalTasks = myTasks.length;
  const completedTasks = myTasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Filter & Search Logic
  const filteredTasks = myTasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' ||
                          (filterStatus === 'completed' && task.completed) ||
                          (filterStatus === 'pending' && !task.completed);

    return matchesSearch && matchesPriority && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans relative overflow-x-hidden">
      {/* Animated Mesh Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[30%] right-[5%] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Navbar Banner */}
      <header className="backdrop-blur-2xl bg-white/5 border-b border-white/10 sticky top-0 z-40 px-6 py-4 shadow-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={employee.avatar}
              alt={employee.name}
              className="w-10 h-10 rounded-xl object-cover border border-white/20 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg text-white tracking-tight font-display">Welcome, {employee.name.split(' ')[0]}!</h1>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-purple-500/20 border border-purple-500/30 text-purple-300 rounded-md font-mono">
                  Employee Portal
                </span>
              </div>
              <p className="text-xs text-white/50">Track and update your personal task milestones</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-employee-logout"
              type="button"
              onClick={onLogout}
              className="flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-rose-400 bg-white/5 hover:bg-rose-500/10 px-3.5 py-2.5 rounded-xl transition-all border border-white/10 hover:border-rose-500/30 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* LEFT COLUMN: Employee Profile Metadata (4 cols on desktop) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Detailed Profile Summary Card */}
          <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-6 shadow-2xl relative overflow-hidden">
            {/* Soft decorative background circles */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />

            <div className="relative flex flex-col items-center text-center">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-24 h-24 rounded-3xl object-cover border-4 border-white/10 shadow-lg mb-4"
              />

              <h2 className="text-xl font-bold text-white tracking-tight font-display">{employee.name}</h2>
              <span className="px-2.5 py-0.5 text-[10px] font-bold font-mono tracking-widest text-indigo-300 bg-white/10 border border-white/5 rounded-md mt-1.5 uppercase">
                ID: {employee.id}
              </span>

              <div className="w-full mt-6 space-y-3.5 text-left border-t border-white/5 pt-6">
                <div className="flex items-center gap-3 text-sm text-white/75">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-purple-300 shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-white/40 font-bold uppercase tracking-widest font-mono">Role</div>
                    <div className="font-semibold text-white text-xs">{employee.role}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-white/75">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-purple-300 shrink-0">
                    <Building className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-white/40 font-bold uppercase tracking-widest font-mono">Department</div>
                    <div className="font-semibold text-white text-xs">{employee.department}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-white/75">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-purple-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-white/40 font-bold uppercase tracking-widest font-mono">E-Mail</div>
                    <div className="font-semibold text-white text-xs font-mono truncate max-w-[180px]">{employee.email}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics & Progress Tracking Card */}
          <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-6 shadow-2xl space-y-4">
            <h3 className="font-bold text-white/50 text-xs uppercase tracking-widest font-mono">Work Progress</h3>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 p-3.5 rounded-2xl border border-white/5 text-center">
                <div className="text-xl font-bold text-white">{pendingTasks}</div>
                <div className="text-[10px] text-white/40 font-bold uppercase font-mono mt-0.5">Pending</div>
              </div>
              <div className="bg-emerald-500/10 p-3.5 border border-emerald-500/20 rounded-2xl text-center">
                <div className="text-xl font-bold text-emerald-400">{completedTasks}</div>
                <div className="text-[10px] text-emerald-400/60 font-bold uppercase font-mono mt-0.5">Completed</div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white/50">Overall Target Rate</span>
                <span className="font-bold text-white font-mono">{completionPercentage}%</span>
              </div>
              <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden border border-white/5">
                <div
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>

            {/* Motivational message when 100% completed */}
            {completionPercentage === 100 && totalTasks > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 rounded-2xl text-xs flex items-center gap-2.5"
              >
                <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-bold">Excellent job!</span> You have successfully delivered all targets allocated to you. Keep it up!
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Active Work Titles & Task Lists (8 cols on desktop) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Controls: Search and Filters */}
          <div className="backdrop-blur-xl bg-white/5 p-4 rounded-3xl border border-white/10 shadow-lg space-y-3 sm:space-y-0 sm:flex sm:items-center sm:gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/40">
                <Search className="w-4.5 h-4.5" />
              </div>
              <input
                id="employee-task-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search your assigned tasks..."
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-2xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 focus:bg-white/10 transition-all"
              />
            </div>

            {/* Simple Filters row */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl py-1.5 px-3">
                <AlertTriangle className="w-3.5 h-3.5 text-indigo-300 mr-2" />
                <select
                  id="employee-priority-filter"
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="bg-transparent border-none text-xs font-semibold text-white/80 focus:outline-hidden cursor-pointer bg-slate-900"
                >
                  <option value="all" className="bg-slate-900 text-white">All Priorities</option>
                  <option value="high" className="bg-slate-900 text-white">High Only</option>
                  <option value="medium" className="bg-slate-900 text-white">Medium Only</option>
                  <option value="low" className="bg-slate-900 text-white">Low Only</option>
                </select>
              </div>

              <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl py-1.5 px-3">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-300 mr-2" />
                <select
                  id="employee-status-filter"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-transparent border-none text-xs font-semibold text-white/80 focus:outline-hidden cursor-pointer bg-slate-900"
                >
                  <option value="all" className="bg-slate-900 text-white">All Statuses</option>
                  <option value="completed" className="bg-slate-900 text-white">Completed</option>
                  <option value="pending" className="bg-slate-900 text-white">In Progress</option>
                </select>
              </div>
            </div>
          </div>

          {/* Detailed Task Stack */}
          {filteredTasks.length === 0 ? (
            <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-12 text-center text-white/60 shadow-2xl">
              <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center mx-auto text-white/40 mb-3 border border-white/10">
                <Smile className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">All clear or no tasks match filters!</h3>
              <p className="text-xs text-white/40 mt-1 max-w-xs mx-auto">
                {totalTasks === 0 
                  ? "There are currently no tasks allocated to you by administration. Sit back and relax!"
                  : "Try modifying your filter categories to find specific tasks."
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[10px] text-white/40 font-bold tracking-widest uppercase font-mono px-1">
                <span>ASSIGNED WORK TITLES ({filteredTasks.length})</span>
                <span>CLICK CHECKBOX TO UPDATE STATUS</span>
              </div>

              <div className="grid gap-4">
                {filteredTasks.map((task) => {
                  const isHigh = task.priority === 'high';
                  const isMed = task.priority === 'medium';

                  return (
                    <motion.div
                      id={`employee-task-card-${task.id}`}
                      key={task.id}
                      layout
                      className={`backdrop-blur-xl bg-white/5 rounded-3xl border transition-all duration-200 p-5 flex items-start gap-4 hover:shadow-xl hover:bg-white/8 cursor-default ${
                        task.completed
                          ? 'border-emerald-500/20 bg-emerald-500/3'
                          : 'border-white/10'
                      }`}
                    >
                      {/* Checkbox Trigger button */}
                      <button
                        id={`btn-complete-checkbox-${task.id}`}
                        type="button"
                        onClick={() => onToggleTask(task.id)}
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 cursor-pointer transition-all ${
                          task.completed
                            ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                            : 'border-white/20 bg-white/5 hover:border-purple-400 hover:bg-white/10 text-white'
                        }`}
                      >
                        {task.completed && <Check className="w-4 h-4 stroke-[3]" />}
                      </button>

                      {/* Content block */}
                      <div className="flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-mono font-bold text-white/40">
                            {task.id}
                          </span>

                          <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-lg border ${
                            isHigh
                              ? 'bg-rose-500/20 border-rose-500/30 text-rose-400'
                              : isMed
                                ? 'bg-indigo-500/20 border-indigo-500/30 text-indigo-300'
                                : 'bg-white/5 border-white/10 text-white/50'
                          }`}>
                            {task.priority} Priority
                          </span>

                          {task.completed ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-0.5 rounded-lg">
                              <Check className="w-3 h-3 stroke-[3]" /> Done
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-blue-400 bg-blue-500/20 border border-blue-500/30 px-2.5 py-0.5 rounded-lg">
                              <Clock className="w-3 h-3" /> Active
                            </span>
                          )}
                        </div>

                        <h4 className={`text-base font-bold text-white tracking-tight font-display ${task.completed ? 'line-through text-white/40' : ''}`}>
                          {task.title}
                        </h4>

                        <p className="text-sm text-white/70 leading-relaxed">
                          {task.description}
                        </p>

                        <div className="flex items-center gap-2 text-xs text-white/40 font-semibold pt-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Due date: {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

      </main>
    </div>
  );
}
