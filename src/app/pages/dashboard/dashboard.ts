import { Component } from '@angular/core';
import { TaskService } from '../../shared/task.service';
import { Task } from '../../shared/task.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {
    this.tasks = this.taskService.getTasks();
  }

  get totalTasks(): number {
    return this.tasks.length;
  }

  get myTasks(): number {
    return this.tasks.filter((task: Task) => task.assignee === 'John Doe').length;
  }

  get todo(): number {
    return this.tasks.filter((task: Task) => task.status === 'To Do').length;
  }

  get inProgress(): number {
    return this.tasks.filter((task: Task) => task.status === 'In Progress').length;
  }

  get review(): number {
    return this.tasks.filter((task: Task) => task.status === 'Review').length;
  }

  get completed(): number {
    return this.tasks.filter((task: Task) => task.status === 'Completed').length;
  }

  get recentTasks(): Task[] {
    return [...this.tasks].sort((a: Task, b: Task) => b.id - a.id).slice(0, 5);
  }

  get upcomingDeadlines(): Task[] {
    return [...this.tasks]
      .filter((task: Task) => task.status !== 'Completed')
      .sort((a: Task, b: Task) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
      .slice(0, 4);
  }

  get statusChart(): string {
    const total = this.totalTasks;

    if (total === 0) {
      return 'conic-gradient(#e5e7eb 0deg 360deg)';
    }

    const todoDegrees = (this.todo / total) * 360;
    const progressDegrees = (this.inProgress / total) * 360;
    const reviewDegrees = (this.review / total) * 360;

    const todoEnd = todoDegrees;
    const progressEnd = todoEnd + progressDegrees;
    const reviewEnd = progressEnd + reviewDegrees;

    return `conic-gradient(
      #2563eb 0deg ${todoEnd}deg,
      #f59e0b ${todoEnd}deg ${progressEnd}deg,
      #8b5cf6 ${progressEnd}deg ${reviewEnd}deg,
      #22c55e ${reviewEnd}deg 360deg
    )`;
  }

  getDeadlineClass(task: Task): string {
    const today = new Date();
    const dueDate = new Date(task.dueDate);

    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);

    const difference = (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

    if (difference < 0) {
      return 'overdue';
    }

    if (difference <= 2) {
      return 'warning';
    }

    return '';
  }

  getDeadlineText(task: Task): string {
    const today = new Date();
    const dueDate = new Date(task.dueDate);

    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);

    const difference = (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

    if (difference < 0) {
      return 'Overdue';
    }

    if (difference === 0) {
      return 'Today';
    }

    if (difference === 1) {
      return 'Tomorrow';
    }

    return `${difference} days`;
  }

  formatDate(date: string): string {
    const taskDate = new Date(date);

    return taskDate.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  }
}
