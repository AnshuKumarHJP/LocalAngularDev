import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      // ── Analytics Remote ──
      {
        path: 'dashboard',
        loadComponent: () => loadRemoteModule('analytics', './Dashboard').then(m => m.DashboardComponent)
      },
      {
        path: 'emp-master',
        loadComponent: () => loadRemoteModule('analytics', './EmpMaster').then(m => m.EmpMasterComponent)
      },
      {
        path: 'attrition-analysis',
        loadComponent: () => loadRemoteModule('analytics', './AttritionAnalysis').then(m => m.AttritionAnalysisComponent)
      },
      {
        path: 'retention',
        loadComponent: () => loadRemoteModule('analytics', './Retention').then(m => m.RetentionComponent)
      },
      {
        path: 'tenure',
        loadComponent: () => loadRemoteModule('analytics', './Tenure').then(m => m.TenureComponent)
      },
      {
        path: 'headcount',
        loadComponent: () => loadRemoteModule('analytics', './Headcount').then(m => m.HeadcountComponent)
      },

      // ── Onboarding Remote ──
      {
        path: 'onboarding',
        loadComponent: () => loadRemoteModule('onboarding', './Onboarding').then(m => m.OnboardingPageComponent)
      },

      // ── Operations Remote ──
      {
        path: 'attendance',
        loadComponent: () => loadRemoteModule('operations', './Attendance').then(m => m.AttendanceComponent)
      },
      {
        path: 'generate',
        loadComponent: () => loadRemoteModule('operations', './GenerateDocs').then(m => m.GenerateDocsComponent)
      },
      {
        path: 'import',
        loadComponent: () => loadRemoteModule('operations', './ImportMaster').then(m => m.ImportMasterComponent)
      },
      {
        path: 'dashboard-builder',
        loadChildren: () => loadRemoteModule('operations', './DashboardBuilderRoutes').then(m => m.routes)
      }
    ]
  },
  {
    path: '**',
    loadComponent: () => import('./core/pages/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
