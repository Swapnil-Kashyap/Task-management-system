import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { INITIAL_EMPLOYEES, INITIAL_TASKS } from './mockData';
import { Employee, Task, LoggedInUser } from './types';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';

export default function App() {
  // Load initial states from LocalStorage or default fallback mock data
  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('employee_mgr_employees');
    return saved ? JSON.parse(saved) : INITIAL_EMPLOYEES;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('employee_mgr_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [currentUser, setCurrentUser] = useState<LoggedInUser | null>(() => {
    const saved = localStorage.getItem('employee_mgr_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Keep state synchronized with LocalStorage
  useEffect(() => {
    localStorage.setItem('employee_mgr_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('employee_mgr_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('employee_mgr_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('employee_mgr_current_user');
    }
  }, [currentUser]);

  // Session Handlers
  const handleLogin = (user: LoggedInUser) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Task Handlers (Allocations)
  const handleAddTask = (newTaskDetails: Omit<Task, 'id' | 'createdAt'>) => {
    // Generate a fresh TSK-ID
    const randomNum = Math.floor(100 + Math.random() * 900);
    const id = `TSK-${randomNum}`;

    const newTask: Task = {
      ...newTaskDetails,
      id,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm(`Are you sure you want to delete task "${taskId}"?`)) {
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
    }
  };

  const handleToggleTaskStatus = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Employee Management Handlers
  const handleAddEmployee = (newEmp: Employee) => {
    setEmployees((prev) => [...prev, newEmp]);
  };

  return (
    <div className="bg-slate-950 min-h-screen text-white">
      <AnimatePresence mode="wait">
        {!currentUser ? (
          /* ==================== LOGIN VIEW ==================== */
          <motion.div
            key="login-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Login employees={employees} onLogin={handleLogin} />
          </motion.div>
        ) : currentUser.role === 'admin' ? (
          /* ==================== ADMINISTRATIVE CONSOLE ==================== */
          <motion.div
            key="admin-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <AdminDashboard
              employees={employees}
              tasks={tasks}
              onLogout={handleLogout}
              onAddTask={handleAddTask}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
              onAddEmployee={handleAddEmployee}
            />
          </motion.div>
        ) : (
          /* ==================== INDIVIDUAL EMPLOYEE WORKSPACE ==================== */
          (() => {
            const currentEmployee = employees.find(
              (emp) => emp.id === currentUser.employeeId
            );

            if (!currentEmployee) {
              // Graceful fallback if employee ID is somehow missing
              return (
                <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6 text-center relative overflow-hidden">
                  <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
                  <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
                  
                  <div className="backdrop-blur-2xl bg-white/5 p-8 rounded-3xl border border-white/10 shadow-2xl max-w-sm text-white relative z-10">
                    <h2 className="text-xl font-bold text-white mb-2 font-display">Workspace Conflict</h2>
                    <p className="text-sm text-white/60 mb-4">
                      The logged-in employee ID ({currentUser.employeeId}) was not found in active rosters.
                    </p>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white border border-white/10 rounded-xl text-sm font-semibold transition-all cursor-pointer"
                    >
                      Return to Portal
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <motion.div
                key={`employee-${currentEmployee.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <EmployeeDashboard
                  employee={currentEmployee}
                  tasks={tasks}
                  onLogout={handleLogout}
                  onToggleTask={handleToggleTaskStatus}
                />
              </motion.div>
            );
          })()
        )}
      </AnimatePresence>
    </div>
  );
}
