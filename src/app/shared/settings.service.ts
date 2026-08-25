import { Injectable } from '@angular/core';

export interface AppSettings {
  // Language & Region
  language: string;
  timezone: string;

  // Notifications
  emailNotifications: boolean;
  taskReminders: boolean;
  assignmentNotifications: boolean;
  deadlineAlerts: boolean;

  // Productivity
  defaultTaskView: string;
  tasksPerPage: number;
  defaultSorting: string;
  confirmBeforeDelete: boolean;

  // Goals & Performance
  dailyTaskGoal: number;
  weeklyTaskGoal: number;
  productivityStatistics: boolean;
  completionStreak: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  private readonly storageKey = 'taskTrackerSettings';

  private defaultSettings: AppSettings = {
    // Language & Region
    language: 'English',
    timezone: 'Asia/Kolkata',

    // Notifications
    emailNotifications: true,
    taskReminders: true,
    assignmentNotifications: true,
    deadlineAlerts: true,

    // Productivity
    defaultTaskView: 'List',
    tasksPerPage: 20,
    defaultSorting: 'Due Date',
    confirmBeforeDelete: true,

    // Goals & Performance
    dailyTaskGoal: 5,
    weeklyTaskGoal: 25,
    productivityStatistics: true,
    completionStreak: true,
  };

  getSettings(): AppSettings {
    const savedSettings = localStorage.getItem(this.storageKey);

    if (!savedSettings) {
      return { ...this.defaultSettings };
    }

    try {
      const parsedSettings = JSON.parse(savedSettings);

      return {
        ...this.defaultSettings,
        ...parsedSettings,
      };
    } catch {
      return { ...this.defaultSettings };
    }
  }

  saveSettings(settings: AppSettings): void {
    localStorage.setItem(this.storageKey, JSON.stringify(settings));

    console.log('Settings saved successfully');
  }
}
