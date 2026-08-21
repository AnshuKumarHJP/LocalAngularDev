import { Routes } from '@angular/router';
import { DashboardConfigMainComponent } from './components/dashboard-config-main/dashboard-config-main';

export const routes: Routes = [
  {
    path: '',
    component: DashboardConfigMainComponent
  },
  {
    path: '**',
    component: DashboardConfigMainComponent
  }
];
