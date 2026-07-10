import React, { useState } from 'react';
import {
  LogOut, Plus, Search, Filter, Trash2, Edit2, CheckCircle2, Clock, Users,
  Calendar, TrendingUp, AlertTriangle, X, ShieldAlert, Check, PlusCircle,
  Briefcase, Mail, Building
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Employee, Task, TaskPriority } from '../types';

interface AdminDashboardProps {
  employees: Employee[];
  tasks: Task[];
  onLogout: () => void;
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onAddEmployee: (employee: Employee) => void;
}

export default function AdminDashboard({
  employees,
  tasks,
  onLogout,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onAddEmployee
}: AdminDashboardProps) {
  // Navigation & view states
  const [activeTab, setActiveTab] = useState<'tasks' | 'employees'>('tasks');

  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEmployee, setFilterEmployee] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Modal States
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false);

  // Task Form State
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskAssignedTo, setTaskAssignedTo] = useState('');
  const [taskPriority, setTaskPriority] = useState<TaskPriority>('medium');
  const [taskDueDate, setTaskDueDate] = useState('');

  // Employee Form State
  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empRole, setEmpRole] = useState('');
  const [empDept, setEmpDept] = useState('');

  // Form error states
  const [formError, setFormError] = useState('');

  // Calculation Metrics
  const totalTasksCount = tasks.length;
  const completedTasksCount = tasks.filter(t => t.completed).length;
  const pendingTasksCount = totalTasksCount - completedTasksCount;
  const completionRate = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  // Open Task Modal for Creating
  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setTaskTitle('');
    setTaskDesc('');
    setTaskAssignedTo(employees[0]?.id || '');
    setTaskPriority('medium');
    setTaskDueDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]); // 1 week ahead default
    setFormError('');
    setIsTaskModalOpen(true);
  };

  // Open Task Modal for Editing
  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    setTaskTitle(task.title);
    setTaskDesc(task.description);
    setTaskAssignedTo(task.assignedTo);
    setTaskPriority(task.priority);
    setTaskDueDate(task.dueDate);
    setFormError('');
    setIsTaskModalOpen(true);
  };

  // Save Task (Create or Update)
  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!taskTitle.trim() || !taskDesc.trim() || !taskAssignedTo || !taskDueDate) {
      setFormError('Please fill in all fields.');
      return;
    }

    if (editingTask) {
      onUpdateTask({
        ...editingTask,
        title: taskTitle.trim(),
        description: taskDesc.trim(),
        assignedTo: taskAssignedTo,
        priority: taskPriority,
        dueDate: taskDueDate,
      });
    } else {
      onAddTask({
        title: taskTitle.trim(),
        description: taskDesc.trim(),
        assignedTo: taskAssignedTo,
        completed: false,
        priority: taskPriority,
        dueDate: taskDueDate,
      });
    }

    setIsTaskModalOpen(false);
  };

  // Save Employee
  const handleSaveEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!empName.trim() || !empEmail.trim() || !empRole.trim() || !empDept.trim()) {
      setFormError('Please fill in all fields.');
      return;
    }

    // Generate unique ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newEmpId = `EMP-${randomNum}`;

    const defaultAvatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
    ];
    const avatar = defaultAvatars[employees.length % defaultAvatars.length];

    onAddEmployee({
      id: newEmpId,
      name: empName.trim(),
      email: empEmail.trim(),
      avatar,
      role: empRole.trim(),
      department: empDept.trim()
    });

    // Reset Form
    setEmpName('');
    setEmpEmail('');
    setEmpRole('');
    setEmpDept('');
    setIsEmployeeModalOpen(false);
  };

  // Toggle single task completed status inline
  const handleToggleTaskStatus = (task: Task) => {
    onUpdateTask({
      ...task,
      completed: !task.completed
    });
  };

  // Filter & Search Logic
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEmployee = filterEmployee === 'all' || task.assignedTo === filterEmployee;
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' ||
                          (filterStatus === 'completed' && task.completed) ||
                          (filterStatus === 'pending' && !task.completed);

    return matchesSearch && matchesEmployee && matchesPriority && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans relative overflow-x-hidden">
      {/* Animated Mesh Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[30%] right-[5%] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Banner / Navbar */}
      <header className="backdrop-blur-2xl bg-white/5 border-b border-white/10 sticky top-0 z-40 px-6 py-4 shadow-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <ShieldAlert className="w-5.5 h-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg text-white tracking-tight font-display">Admin Dashboard</h1>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 rounded-md font-mono">
                  Console Mode
                </span>
              </div>
              <p className="text-xs text-white/50">Corporate resource allocation and workload overview</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 pr-4 border-r border-white/10">
              <div className="text-right">
                <div className="text-sm font-semibold text-white">System Administrator</div>
                <div className="text-[11px] font-mono text-white/40">admin@company.com</div>
              </div>
              <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white font-semibold font-mono text-xs shadow-inner">
                AD
              </div>
            </div>

            <button
              id="btn-admin-logout"
              type="button"
              onClick={onLogout}
              className="flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-rose-400 bg-white/5 hover:bg-rose-500/10 px-3.5 py-2.5 rounded-xl transition-all border border-white/10 hover:border-rose-500/30 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Exit Admin</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6 relative z-10">
        
        {/* Metric Cards Banner (Bento Layout Grid with Glass Styling) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="backdrop-blur-xl bg-white/5 p-5 rounded-3xl border border-white/10 shadow-lg flex items-center gap-4 hover:bg-white/8 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/80 shrink-0 border border-white/10">
              <Users className="w-5.5 h-5.5 text-purple-400" />
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white font-display leading-none">{employees.length}</div>
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest font-mono mt-1">Total Employees</div>
            </div>
          </div>

          <div className="backdrop-blur-xl bg-white/5 p-5 rounded-3xl border border-white/10 shadow-lg flex items-center gap-4 hover:bg-white/8 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/80 shrink-0 border border-white/10">
              <Calendar className="w-5.5 h-5.5 text-indigo-400" />
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white font-display leading-none">{totalTasksCount}</div>
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest font-mono mt-1">Allocated Tasks</div>
            </div>
          </div>

          <div className="backdrop-blur-xl bg-white/5 p-5 rounded-3xl border border-white/10 shadow-lg flex items-center gap-4 hover:bg-white/8 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/80 shrink-0 border border-white/10">
              <CheckCircle2 className="w-5.5 h-5.5 text-emerald-400" />
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white font-display leading-none">{completedTasksCount}</div>
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest font-mono mt-1">Completed Jobs</div>
            </div>
          </div>

          <div className="backdrop-blur-xl bg-white/5 p-5 rounded-3xl border border-white/10 shadow-lg flex items-center gap-4 hover:bg-white/8 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/80 shrink-0 border border-white/10">
              <TrendingUp className="w-5.5 h-5.5 text-blue-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-baseline justify-between leading-none">
                <span className="text-2xl font-extrabold text-white font-display">{completionRate}%</span>
                <span className="text-[9px] font-mono text-white/40">{pendingTasksCount} Left</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden border border-white/5">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section Navigation Tabs & Action Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 backdrop-blur-xl bg-white/3 p-2 rounded-3xl border border-white/10">
          <div className="flex gap-1.5 p-1 bg-white/5 rounded-2xl border border-white/5">
            <button
              id="admin-tab-tasks"
              type="button"
              onClick={() => setActiveTab('tasks')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'tasks'
                  ? 'bg-white/10 text-white shadow-md border border-white/10'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Calendar className="w-4.5 h-4.5 text-purple-300" />
              Manage Tasks
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/10 text-white/80 font-bold font-mono border border-white/5">
                {totalTasksCount}
              </span>
            </button>
            <button
              id="admin-tab-employees"
              type="button"
              onClick={() => setActiveTab('employees')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'employees'
                  ? 'bg-white/10 text-white shadow-md border border-white/10'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Users className="w-4.5 h-4.5 text-blue-300" />
              Employees
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/10 text-white/80 font-bold font-mono border border-white/5">
                {employees.length}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {activeTab === 'tasks' ? (
              <button
                id="btn-add-task-trigger"
                type="button"
                onClick={handleOpenCreateModal}
                className="flex items-center justify-center gap-2 py-2.5 px-5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold rounded-2xl text-sm shadow-lg shadow-indigo-500/10 border border-white/10 hover:border-white/20 transition-all cursor-pointer grow sm:grow-0"
              >
                <Plus className="w-4.5 h-4.5" />
                Assign New Task
              </button>
            ) : (
              <button
                id="btn-add-employee-trigger"
                type="button"
                onClick={() => setIsEmployeeModalOpen(true)}
                className="flex items-center justify-center gap-2 py-2.5 px-5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-500 text-white font-bold rounded-2xl text-sm shadow-lg shadow-indigo-500/10 border border-white/10 hover:border-white/20 transition-all cursor-pointer grow sm:grow-0"
              >
                <PlusCircle className="w-4.5 h-4.5" />
                Onboard Employee
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Panel Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'tasks' ? (
            /* ==================== TASKS SUB-VIEW ==================== */
            <motion.div
              key="tasks-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Search & Filter Bar */}
              <div className="backdrop-blur-xl bg-white/5 p-4 rounded-3xl border border-white/10 shadow-lg space-y-3 sm:space-y-0 sm:flex sm:items-center sm:gap-3">
                {/* Search Field */}
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/40">
                    <Search className="w-4.5 h-4.5" />
                  </div>
                  <input
                    id="task-search-input"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search tasks by title, content, objective..."
                    className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-2xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 focus:bg-white/10 transition-all"
                  />
                </div>

                {/* Filters Row */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* Employee Filter */}
                  <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl py-1.5 px-3">
                    <Users className="w-3.5 h-3.5 text-purple-300 mr-2" />
                    <select
                      id="filter-employee-select"
                      value={filterEmployee}
                      onChange={(e) => setFilterEmployee(e.target.value)}
                      className="bg-transparent border-none text-xs font-bold text-white/80 focus:outline-hidden cursor-pointer bg-slate-900"
                    >
                      <option value="all" className="bg-slate-900 text-white">All Staff</option>
                      {employees.map(emp => (
                        <option key={emp.id} value={emp.id} className="bg-slate-900 text-white">{emp.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Priority Filter */}
                  <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl py-1.5 px-3">
                    <AlertTriangle className="w-3.5 h-3.5 text-indigo-300 mr-2" />
                    <select
                      id="filter-priority-select"
                      value={filterPriority}
                      onChange={(e) => setFilterPriority(e.target.value)}
                      className="bg-transparent border-none text-xs font-bold text-white/80 focus:outline-hidden cursor-pointer bg-slate-900"
                    >
                      <option value="all" className="bg-slate-900 text-white">All Priorities</option>
                      <option value="high" className="bg-slate-900 text-white">High Only</option>
                      <option value="medium" className="bg-slate-900 text-white">Medium Only</option>
                      <option value="low" className="bg-slate-900 text-white">Low Only</option>
                    </select>
                  </div>

                  {/* Status Filter */}
                  <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl py-1.5 px-3">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-300 mr-2" />
                    <select
                      id="filter-status-select"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="bg-transparent border-none text-xs font-bold text-white/80 focus:outline-hidden cursor-pointer bg-slate-900"
                    >
                      <option value="all" className="bg-slate-900 text-white">All Statuses</option>
                      <option value="completed" className="bg-slate-900 text-white">Completed</option>
                      <option value="pending" className="bg-slate-900 text-white">In Progress</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Tasks List Grid with Frosted Row Items */}
              {filteredTasks.length === 0 ? (
                <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-12 text-center text-white/60 shadow-2xl">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto text-white/40 mb-3">
                    <Filter className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white">No tasks match your filter criteria</h3>
                  <p className="text-xs text-white/40 mt-1 max-w-xs mx-auto">Try resetting some of your search queries or adding a new task from scratch.</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {filteredTasks.map((task) => {
                    const assignee = employees.find(e => e.id === task.assignedTo);
                    const isHigh = task.priority === 'high';
                    const isMed = task.priority === 'medium';

                    return (
                      <motion.div
                        id={`admin-task-card-${task.id}`}
                        key={task.id}
                        layoutId={`task-container-${task.id}`}
                        className={`backdrop-blur-xl bg-white/5 rounded-3xl border transition-all duration-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-xl hover:bg-white/8 ${
                          task.completed
                            ? 'border-emerald-500/20 bg-emerald-500/3'
                            : 'border-white/10'
                        }`}
                      >
                        {/* Task Title & Details */}
                        <div className="flex-1 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            {/* Task ID Label */}
                            <span className="text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-md bg-white/10 text-indigo-300 border border-white/5">
                              {task.id}
                            </span>

                            {/* Task Completion Badge */}
                            {task.completed ? (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-0.5 rounded-lg">
                                <Check className="w-3 h-3 stroke-[3]" /> Completed
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-blue-400 bg-blue-500/20 border border-blue-500/30 px-2.5 py-0.5 rounded-lg">
                                <Clock className="w-3 h-3" /> In Progress
                              </span>
                            )}

                            {/* Priority Badge */}
                            <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-lg border ${
                              isHigh
                                ? 'bg-rose-500/20 border-rose-500/30 text-rose-400'
                                : isMed
                                  ? 'bg-indigo-500/20 border-indigo-500/30 text-indigo-300'
                                  : 'bg-white/5 border-white/10 text-white/50'
                            }`}>
                              {task.priority} Priority
                            </span>
                          </div>

                          <h3 className={`text-base font-bold text-white tracking-tight font-display ${task.completed ? 'line-through text-white/40' : ''}`}>
                            {task.title}
                          </h3>

                          <p className="text-sm text-white/70 max-w-3xl line-clamp-2 leading-relaxed">
                            {task.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-white/40">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-white/40" />
                              Due {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                            <span>•</span>
                            <span>Created {new Date(task.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>

                        {/* Assignee Card & Action Controls */}
                        <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-white/5">
                          {/* Assignee Profile Snapshot */}
                          {assignee ? (
                            <div className="flex items-center gap-2.5">
                              <img
                                src={assignee.avatar}
                                alt={assignee.name}
                                className="w-9.5 h-9.5 rounded-xl object-cover border border-white/20 shadow-lg"
                              />
                              <div className="text-left">
                                <div className="text-xs font-bold text-white">{assignee.name}</div>
                                <div className="text-[10px] font-semibold text-indigo-300 font-mono">{assignee.id}</div>
                              </div>
                            </div>
                          ) : (
                            <div className="text-xs text-rose-400 font-semibold bg-rose-500/10 border border-rose-500/20 px-2 py-1 rounded-md">
                              Unassigned
                            </div>
                          )}

                          {/* Action Button Strip */}
                          <div className="flex items-center gap-1">
                            {/* Toggle Completion */}
                            <button
                              id={`btn-toggle-task-${task.id}`}
                              type="button"
                              onClick={() => handleToggleTaskStatus(task)}
                              title={task.completed ? "Mark as pending" : "Mark as completed"}
                              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                                task.completed
                                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/30'
                                  : 'bg-white/5 border-white/10 text-white/55 hover:text-white hover:bg-white/10'
                              }`}
                            >
                              <Check className="w-4 h-4 stroke-[3]" />
                            </button>

                            {/* Edit Button */}
                            <button
                              id={`btn-edit-task-${task.id}`}
                              type="button"
                              onClick={() => handleOpenEditModal(task)}
                              title="Edit details"
                              className="p-2.5 bg-white/5 border border-white/10 text-white/75 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>

                            {/* Delete Button */}
                            <button
                              id={`btn-delete-task-${task.id}`}
                              type="button"
                              onClick={() => onDeleteTask(task.id)}
                              title="Delete task"
                              className="p-2.5 bg-white/5 border border-white/10 text-rose-400 hover:text-rose-300 hover:bg-rose-500/15 rounded-xl transition-all cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          ) : (
            /* ==================== EMPLOYEES SUB-VIEW ==================== */
            <motion.div
              key="employees-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {employees.map((emp) => {
                const empTasks = tasks.filter(t => t.assignedTo === emp.id);
                const completedEmpTasks = empTasks.filter(t => t.completed).length;
                const progressRatio = empTasks.length > 0 ? Math.round((completedEmpTasks / empTasks.length) * 100) : 0;

                return (
                  <div
                    id={`admin-employee-card-${emp.id}`}
                    key={emp.id}
                    className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-5 flex flex-col justify-between hover:shadow-xl hover:bg-white/8 transition-all duration-200 group"
                  >
                    <div>
                      {/* Top profile banner */}
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={emp.avatar}
                            alt={emp.name}
                            className="w-12 h-12 rounded-2xl object-cover border border-white/20 shadow-md"
                          />
                          <div>
                            <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors tracking-tight text-base leading-tight font-display">
                              {emp.name}
                            </h3>
                            <span className="text-[10px] font-mono text-indigo-300 font-bold bg-white/5 px-2 py-0.5 rounded border border-white/5 mt-1 inline-block">
                              {emp.id}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Contact & Dept Info */}
                      <div className="space-y-2 mb-5">
                        <div className="flex items-center gap-2 text-xs text-white/60">
                          <Briefcase className="w-3.5 h-3.5 text-white/40 shrink-0" />
                          <span className="truncate">{emp.role}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-white/60">
                          <Building className="w-3.5 h-3.5 text-white/40 shrink-0" />
                          <span>{emp.department}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-white/40 font-mono">
                          <Mail className="w-3.5 h-3.5 text-white/40 shrink-0" />
                          <span className="truncate">{emp.email}</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Workload snapshot */}
                    <div className="pt-4 border-t border-white/5 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white/50">Workload Completion</span>
                        <span className="font-mono font-bold text-white">{completedEmpTasks}/{empTasks.length} Completed</span>
                      </div>

                      <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden border border-white/5">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            progressRatio === 100
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                              : progressRatio > 40
                                ? 'bg-gradient-to-r from-purple-500 to-indigo-500'
                                : 'bg-gradient-to-r from-amber-500 to-rose-500'
                          }`}
                          style={{ width: `${empTasks.length > 0 ? progressRatio : 0}%` }}
                        />
                      </div>

                      {/* Micro Priority counters */}
                      {empTasks.length > 0 && (
                        <div className="flex gap-2 pt-1 text-[10px] font-bold font-mono text-white/40">
                          <span className="text-rose-400">{empTasks.filter(t => t.priority === 'high' && !t.completed).length} High Pending</span>
                          <span>•</span>
                          <span className="text-indigo-300">{empTasks.filter(t => t.priority === 'medium' && !t.completed).length} Med Pending</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================== CREATE / EDIT TASK SLIDEOVER MODAL (Frosted Dark) ==================== */}
        <AnimatePresence>
          {isTaskModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay Background */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsTaskModalOpen(false)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
              />

              {/* Form Card Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="bg-slate-900/90 border border-white/15 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden relative z-10 text-white backdrop-blur-2xl"
              >
                {/* Modal Header */}
                <div className="px-6 py-5 border-b border-white/5 bg-white/2 flex items-center justify-between">
                  <div>
                    <h2 id="modal-task-title" className="text-lg font-bold text-white tracking-tight font-display">
                      {editingTask ? `Edit Task Details (${editingTask.id})` : 'Assign New Corporate Task'}
                    </h2>
                    <p className="text-xs text-white/50 mt-0.5">Define objectives and allocate to specific staff</p>
                  </div>
                  <button
                    id="btn-close-task-modal"
                    type="button"
                    onClick={() => setIsTaskModalOpen(false)}
                    className="p-1.5 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSaveTask} className="p-6 space-y-4">
                  {formError && (
                    <div className="p-3 bg-rose-500/15 border border-rose-500/20 rounded-xl text-rose-300 text-xs font-semibold">
                      {formError}
                    </div>
                  )}

                  {/* Task Title */}
                  <div>
                    <label htmlFor="modal-task-input-title" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                      Task Title
                    </label>
                    <input
                      id="modal-task-input-title"
                      type="text"
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      placeholder="e.g. Optimize analytical SQL aggregates"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 focus:bg-white/10 transition-all"
                    />
                  </div>

                  {/* Task Description */}
                  <div>
                    <label htmlFor="modal-task-input-desc" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                      Description & Deliverables
                    </label>
                    <textarea
                      id="modal-task-input-desc"
                      value={taskDesc}
                      onChange={(e) => setTaskDesc(e.target.value)}
                      placeholder="Specify deliverables, milestones, and design guidelines for this task..."
                      rows={3}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 focus:bg-white/10 transition-all resize-none"
                    />
                  </div>

                  {/* Assigned To (Employee dropdown) */}
                  <div>
                    <label htmlFor="modal-task-select-assignee" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                      Assign To Employee
                    </label>
                    <select
                      id="modal-task-select-assignee"
                      value={taskAssignedTo}
                      onChange={(e) => setTaskAssignedTo(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-sm text-white focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 transition-all cursor-pointer"
                    >
                      {employees.map(emp => (
                        <option key={emp.id} value={emp.id} className="bg-slate-900 text-white">
                          {emp.name} ({emp.id} - {emp.role})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dual Grid: Priority & Due Date */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-task-select-priority" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                        Priority Level
                      </label>
                      <select
                        id="modal-task-select-priority"
                        value={taskPriority}
                        onChange={(e) => setTaskPriority(e.target.value as TaskPriority)}
                        className="w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-sm text-white focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 transition-all cursor-pointer"
                      >
                        <option value="high" className="bg-slate-900 text-white">🔥 High</option>
                        <option value="medium" className="bg-slate-900 text-white">⚡ Medium</option>
                        <option value="low" className="bg-slate-900 text-white">🌱 Low</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="modal-task-input-due" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                        Due Date
                      </label>
                      <input
                        id="modal-task-input-due"
                        type="date"
                        value={taskDueDate}
                        onChange={(e) => setTaskDueDate(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-sm text-white focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 transition-all cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Action row */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-end gap-2.5">
                    <button
                      id="btn-cancel-task"
                      type="button"
                      onClick={() => setIsTaskModalOpen(false)}
                      className="px-4.5 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white hover:bg-white/5 text-sm font-semibold transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      id="btn-submit-task"
                      type="submit"
                      className="px-5.5 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white border border-white/10 hover:border-white/20 rounded-xl text-sm font-semibold shadow-lg transition-all cursor-pointer"
                    >
                      {editingTask ? 'Save Modifications' : 'Create & Delegate'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ==================== ONBOARD EMPLOYEE MODAL (Frosted Dark) ==================== */}
        <AnimatePresence>
          {isEmployeeModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay Background */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsEmployeeModalOpen(false)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
              />

              {/* Form Card Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="bg-slate-900/90 border border-white/15 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative z-10 text-white backdrop-blur-2xl"
              >
                {/* Modal Header */}
                <div className="px-6 py-5 border-b border-white/5 bg-white/2 flex items-center justify-between">
                  <div>
                    <h2 id="modal-employee-title" className="text-lg font-bold text-white tracking-tight font-display">Onboard New Staff</h2>
                    <p className="text-xs text-white/50 mt-0.5">Register corporate accounts and provision workloads</p>
                  </div>
                  <button
                    id="btn-close-employee-modal"
                    type="button"
                    onClick={() => setIsEmployeeModalOpen(false)}
                    className="p-1.5 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSaveEmployee} className="p-6 space-y-4">
                  {formError && (
                    <div className="p-3 bg-rose-500/15 border border-rose-500/20 rounded-xl text-rose-300 text-xs font-semibold">
                      {formError}
                    </div>
                  )}

                  {/* Name */}
                  <div>
                    <label htmlFor="modal-emp-input-name" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                      Full Name
                    </label>
                    <input
                      id="modal-emp-input-name"
                      type="text"
                      value={empName}
                      onChange={(e) => setEmpName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 focus:bg-white/10 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="modal-emp-input-email" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                      Email Address
                    </label>
                    <input
                      id="modal-emp-input-email"
                      type="email"
                      value={empEmail}
                      onChange={(e) => setEmpEmail(e.target.value)}
                      placeholder="john.doe@company.com"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 focus:bg-white/10 transition-all"
                    />
                  </div>

                  {/* Grid: Job Role & Department */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-emp-input-role" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                        Professional Role
                      </label>
                      <input
                        id="modal-emp-input-role"
                        type="text"
                        value={empRole}
                        onChange={(e) => setEmpRole(e.target.value)}
                        placeholder="e.g. Backend Dev"
                        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 focus:bg-white/10 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="modal-emp-input-dept" className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-widest font-mono">
                        Department
                      </label>
                      <input
                        id="modal-emp-input-dept"
                        type="text"
                        value={empDept}
                        onChange={(e) => setEmpDept(e.target.value)}
                        placeholder="e.g. Engineering"
                        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 focus:bg-white/10 transition-all"
                      />
                    </div>
                  </div>

                  {/* Action row */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-end gap-2.5">
                    <button
                      id="btn-cancel-employee"
                      type="button"
                      onClick={() => setIsEmployeeModalOpen(false)}
                      className="px-4.5 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white hover:bg-white/5 text-sm font-semibold transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      id="btn-submit-employee"
                      type="submit"
                      className="px-5.5 py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-600 text-white border border-white/10 hover:border-white/20 rounded-xl text-sm font-semibold shadow-lg transition-all cursor-pointer"
                    >
                      Onboard Employee
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}
