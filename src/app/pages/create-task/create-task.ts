import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../shared/task.service';

@Component({
  selector: 'app-create-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-task.html',
  styleUrl: './create-task.scss',
})
export class CreateTask implements OnInit {
  isEditMode = false;
  taskId: number | null = null;

  task = {
    title: '',
    description: '',
    assignee: 'John Doe',
    priority: 'High',
    dueDate: '',
    status: 'To Do',
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private taskService: TaskService,
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.taskId = Number(id);
      this.isEditMode = true;

      const existingTask = this.taskService.getTaskById(this.taskId);

      if (existingTask) {
        this.task = {
          title: existingTask.title,
          description: existingTask.description ?? '',
          assignee: existingTask.assignee,
          priority: existingTask.priority,
          dueDate: existingTask.dueDate,
          status: existingTask.status,
        };
      }
    }
  }

  saveTask() {
    if (this.isEditMode && this.taskId !== null) {
      this.taskService.updateTask(this.taskId, this.task);

      console.log('Task updated:', this.task);
    } else {
      this.taskService.addTask(this.task);

      console.log('Task created:', this.task);
    }

    this.router.navigate(['/tasks']);
  }

  cancel() {
    this.router.navigate(['/tasks']);
  }
}
