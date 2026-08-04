import { Routes } from '@angular/router';
import { DashboardConfigMainComponent } from './components/dashboard-config-main/dashboard-config-main';
import { DashboardLayoutComponent } from './dashboard-layout/dashboard-layout';
import { DashboardWidgetsComponent } from './components/dashboard-widgets/dashboard-widgets';
import { DashboardDataFiltersComponent } from './components/dashboard-data-filters/dashboard-data-filters';
import { RoleAssignmentComponent } from './components/role-assignment/role-assignment';
import { PermissionsComponent } from './components/permissions/permissions';

export const routes: Routes = [
  {
    path: '',
    component: DashboardConfigMainComponent,
    children: [
      { path: '', redirectTo: 'layout', pathMatch: 'full' },
      { path: 'layout', component: DashboardLayoutComponent },
      { path: 'widgets', component: DashboardWidgetsComponent },
      { path: 'data-filters', component: DashboardDataFiltersComponent },
      { path: 'role-assignment', component: RoleAssignmentComponent },
      { path: 'permissions', component: PermissionsComponent },
    ]
  }
];
