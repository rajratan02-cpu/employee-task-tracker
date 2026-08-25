import { Task } from './task.model';
export const dashboardStats = {
  totalTasks: 24,
  myTasks: 8,
  inProgress: 10,
  completed: 6,
};

export const recentTasks: Task[] = [
  {
    id: 1,
    title: 'Design Login Page',
    description: 'Create login page UI based on the new design.',
    assignee: 'John Doe',
    status: 'In Progress',
    priority: 'High',
    dueDate: '2026-08-01',
  },
  {
    id: 2,
    title: 'API Integration',
    description: 'Integrate the required APIs with the application.',
    assignee: 'Jane Smith',
    status: 'Completed',
    priority: 'Medium',
    dueDate: '2026-08-03',
  },
];
