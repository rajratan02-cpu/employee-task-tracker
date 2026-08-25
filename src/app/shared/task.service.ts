import { Injectable } from '@angular/core';
import { recentTasks } from './mock-data';
import { Task } from './task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly storageKey = 'employee_task_tracker_tasks';

  private tasks: Task[] = [];

  constructor() {
    this.loadTasks();
  }

  private loadTasks(): void {
    const savedTasks = localStorage.getItem(this.storageKey);

    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks) as Task[];
    } else {
      this.tasks = [...recentTasks];
      this.saveTasks();
    }
  }

  private saveTasks(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find((task: Task) => task.id === id);
  }

  addTask(task: Omit<Task, 'id'>): void {
    const newId =
      this.tasks.length > 0 ? Math.max(...this.tasks.map((task: Task) => task.id)) + 1 : 1;

    const newTask: Task = {
      id: newId,
      ...task,
    };

    this.tasks.push(newTask);

    this.saveTasks();

    console.log('Task saved to localStorage:', newTask);
  }

  updateTask(id: number, updatedTask: Omit<Task, 'id'>): void {
    const index = this.tasks.findIndex((task: Task) => task.id === id);

    if (index !== -1) {
      this.tasks[index] = {
        id,
        ...updatedTask,
      };

      this.saveTasks();

      console.log('Task updated in localStorage:', this.tasks[index]);
    }
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter((task: Task) => task.id !== id);

    this.saveTasks();

    console.log('Task deleted. Remaining tasks:', this.tasks);
  }
}
