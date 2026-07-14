import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'attendance',
    pathMatch: 'full'
  },
  {
    path: 'attendance',
    loadComponent: () => import('./features/operations.components').then(m => m.AttendanceComponent)
  },
  {
    path: 'generate',
    loadComponent: () => import('./features/operations.components').then(m => m.GenerateDocsComponent)
  },
  {
    path: 'import',
    loadComponent: () => import('./features/operations.components').then(m => m.ImportMasterComponent)
  }
];
