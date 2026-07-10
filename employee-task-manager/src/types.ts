export interface Employee {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  department: string;
}

export type TaskPriority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string; // Employee ID
  completed: boolean;
  priority: TaskPriority;
  dueDate: string;
  createdAt: string;
}

export type UserRole = 'admin' | 'employee';

export interface LoggedInUser {
  role: UserRole;
  email?: string;
  employeeId?: string;
}
