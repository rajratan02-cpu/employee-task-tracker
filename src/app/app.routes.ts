import { Routes } from '@angular/router';
import { DashboardLayout } from './layout/dashboard-layout/dashboard-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { TaskList } from './pages/task-list/task-list';
import { CreateTask } from './pages/create-task/create-task';
import { EditTask } from './pages/edit-task/edit-task';
import { Profile } from './pages/profile/profile';
import { Settings } from './pages/settings/settings';
import { About } from './pages/about/about';

export const routes: Routes = [
  {
    path: '',
    component: DashboardLayout,
    children: [
      { path: '', component: Dashboard },
      { path: 'tasks', component: TaskList },
      { path: 'create-task', component: CreateTask },
      { path: 'create-task/:id', component: CreateTask },
      { path: 'edit-task/:id', component: EditTask },
      { path: 'profile', component: Profile },
      { path: 'settings', component: Settings },
      { path: 'about', component: About },
    ],
  },
];
