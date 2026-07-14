import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'emp-master',
    loadComponent: () => import('./features/emp-master/emp-master.component').then(m => m.EmpMasterComponent)
  },
  {
    path: 'attrition-analysis',
    loadComponent: () => import('./features/attrition-analysis/attrition-analysis.component').then(m => m.AttritionAnalysisComponent)
  },
  {
    path: 'retention',
    loadComponent: () => import('./features/retention/retention.component').then(m => m.RetentionComponent)
  },
  {
    path: 'tenure',
    loadComponent: () => import('./features/tenure/tenure.component').then(m => m.TenureComponent)
  },
  {
    path: 'headcount',
    loadComponent: () => import('./features/headcount/headcount.component').then(m => m.HeadcountComponent)
  }
];
