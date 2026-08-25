import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../shared/task.service';
import { Task } from '../../shared/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  tasks: Task[] = [];

  searchText = '';
  selectedStatus = 'All';
  selectedPriority = 'All';
  selectedAssignee = 'All';

  constructor(private taskService: TaskService) {
    this.tasks = this.taskService.getTasks();
  }

  get filteredTasks(): Task[] {
    return this.tasks.filter((task: Task) => {
      const matchesSearch = task.title.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesStatus = this.selectedStatus === 'All' || task.status === this.selectedStatus;

      const matchesPriority =
        this.selectedPriority === 'All' || task.priority === this.selectedPriority;

      const matchesAssignee =
        this.selectedAssignee === 'All' || task.assignee === this.selectedAssignee;

      return matchesSearch && matchesStatus && matchesPriority && matchesAssignee;
    });
  }

  resetFilters(): void {
    this.searchText = '';
    this.selectedStatus = 'All';
    this.selectedPriority = 'All';
    this.selectedAssignee = 'All';
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
    this.tasks = this.taskService.getTasks();
  }
  getProfileImage(assignee: string): string {
    switch (assignee) {
      case 'John Doe':
        return 'assets/profiles/john.jpg';

      case 'Jane Smith':
        return 'assets/profiles/jane.jpg';

      case 'Mike Johnson':
        return 'assets/profiles/mike.jpg';

      case 'Sarah Wilson':
        return 'assets/profiles/sarah.jpg';

      case 'Bruce Banner':
        return 'assets/profiles/bruce.jpg';

      default:
        return '';
    }
  }
}
