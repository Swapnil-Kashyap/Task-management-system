import { Employee, Task } from './types';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'EMP-2041',
    name: 'Alex Rivera',
    email: 'alex.rivera@company.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'Lead UI/UX Designer',
    department: 'Product & Design'
  },
  {
    id: 'EMP-3082',
    name: 'Sofia Chen',
    email: 'sofia.chen@company.com',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    role: 'Senior Frontend Engineer',
    department: 'Engineering'
  },
  {
    id: 'EMP-4923',
    name: 'Marcus Johnson',
    email: 'marcus.j@company.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'Cloud Solutions Architect',
    department: 'DevOps & Infra'
  },
  {
    id: 'EMP-5114',
    name: 'Aisha Patel',
    email: 'aisha.patel@company.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    role: 'QA Automation Lead',
    department: 'Quality Assurance'
  },
  {
    id: 'EMP-6705',
    name: 'David Vance',
    email: 'david.vance@company.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    role: 'Product Manager',
    department: 'Management'
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'TSK-101',
    title: 'Complete high-fidelity checkout UI mockups',
    description: 'Design the responsive web and mobile checkout flows. Align with the updated brand guidelines and payment methods.',
    assignedTo: 'EMP-2041',
    completed: true,
    priority: 'high',
    dueDate: '2026-07-15',
    createdAt: '2026-07-01'
  },
  {
    id: 'TSK-102',
    title: 'Design a motion-driven design system',
    description: 'Document standard timing curves, micro-interactions, and motion tokens for button hovers, dropdowns, and modal transitions.',
    assignedTo: 'EMP-2041',
    completed: false,
    priority: 'medium',
    dueDate: '2026-07-22',
    createdAt: '2026-07-05'
  },
  {
    id: 'TSK-201',
    title: 'Implement interactive charts using D3.js',
    description: 'Build a performant and responsive data visualization dashboard in the analytics page. Must support tooltips and filtering.',
    assignedTo: 'EMP-3082',
    completed: false,
    priority: 'high',
    dueDate: '2026-07-18',
    createdAt: '2026-07-02'
  },
  {
    id: 'TSK-202',
    title: 'Refactor navigation routing with route transition animations',
    description: 'Integrate fluid page transitions in React using motion, optimizing the load time and preventing layout shifting.',
    assignedTo: 'EMP-3082',
    completed: true,
    priority: 'medium',
    dueDate: '2026-07-10',
    createdAt: '2026-06-28'
  },
  {
    id: 'TSK-301',
    title: 'Deploy microservice container to Cloud Run',
    description: 'Configure CI/CD pipelines to build and deploy the authentication API microservice on Cloud Run with least privilege IAM.',
    assignedTo: 'EMP-4923',
    completed: true,
    priority: 'high',
    dueDate: '2026-07-08',
    createdAt: '2026-06-25'
  },
  {
    id: 'TSK-302',
    title: 'Optimize Postgres database indexes for analytics queries',
    description: 'Analyze slow query logs. Create composite indexes and partition the events table to handle high-write loads.',
    assignedTo: 'EMP-4923',
    completed: false,
    priority: 'high',
    dueDate: '2026-07-20',
    createdAt: '2026-07-04'
  },
  {
    id: 'TSK-401',
    title: 'Perform security penetration testing on OAuth endpoints',
    description: 'Audit callback validations, token storage practices, and state parameters. Document potential vulnerabilities.',
    assignedTo: 'EMP-5114',
    completed: false,
    priority: 'high',
    dueDate: '2026-07-17',
    createdAt: '2026-07-06'
  },
  {
    id: 'TSK-402',
    title: 'Draft automated cypress end-to-end testing suite',
    description: 'Achieve 80%+ test coverage across core e-commerce critical user paths, including login, checkout, and order history.',
    assignedTo: 'EMP-5114',
    completed: true,
    priority: 'low',
    dueDate: '2026-07-12',
    createdAt: '2026-07-02'
  },
  {
    id: 'TSK-501',
    title: 'Finalize Q3 product roadmap & feature prioritization',
    description: 'Review product feedback logs, align engineering capacity with executive goals, and finalize timelines for Q3 releases.',
    assignedTo: 'EMP-6705',
    completed: false,
    priority: 'medium',
    dueDate: '2026-07-25',
    createdAt: '2026-07-08'
  }
];
