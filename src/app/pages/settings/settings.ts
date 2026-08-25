import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SettingsService } from '../../shared/settings.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings implements OnInit {
  // Language & Region
  language = 'English';
  timezone = 'Asia/Kolkata';

  // Notifications
  emailNotifications = true;
  taskReminders = true;
  assignmentNotifications = true;
  deadlineAlerts = true;

  // Productivity
  defaultTaskView = 'List';
  tasksPerPage = 20;
  defaultSorting = 'Due Date';
  confirmBeforeDelete = true;

  // Goals & Performance
  dailyTaskGoal = 5;
  weeklyTaskGoal = 25;
  productivityStatistics = true;
  completionStreak = true;

  constructor(private settingsService: SettingsService) {}

  ngOnInit(): void {
    const settings = this.settingsService.getSettings();

    this.language = settings.language ?? 'English';
    this.timezone = settings.timezone ?? 'Asia/Kolkata';

    this.emailNotifications = settings.emailNotifications ?? true;
    this.taskReminders = settings.taskReminders ?? true;

    this.assignmentNotifications = settings.assignmentNotifications ?? true;

    this.deadlineAlerts = settings.deadlineAlerts ?? true;

    this.defaultTaskView = settings.defaultTaskView ?? 'List';

    this.tasksPerPage = settings.tasksPerPage ?? 20;

    this.defaultSorting = settings.defaultSorting ?? 'Due Date';

    this.confirmBeforeDelete = settings.confirmBeforeDelete ?? true;

    this.dailyTaskGoal = settings.dailyTaskGoal ?? 5;

    this.weeklyTaskGoal = settings.weeklyTaskGoal ?? 25;

    this.productivityStatistics = settings.productivityStatistics ?? true;

    this.completionStreak = settings.completionStreak ?? true;
  }

  saveSettings(): void {
    this.settingsService.saveSettings({
      language: this.language,
      timezone: this.timezone,

      emailNotifications: this.emailNotifications,
      taskReminders: this.taskReminders,
      assignmentNotifications: this.assignmentNotifications,
      deadlineAlerts: this.deadlineAlerts,

      defaultTaskView: this.defaultTaskView,
      tasksPerPage: this.tasksPerPage,
      defaultSorting: this.defaultSorting,
      confirmBeforeDelete: this.confirmBeforeDelete,

      dailyTaskGoal: this.dailyTaskGoal,
      weeklyTaskGoal: this.weeklyTaskGoal,
      productivityStatistics: this.productivityStatistics,
      completionStreak: this.completionStreak,
    });

    console.log('Settings saved successfully');
  }
}
