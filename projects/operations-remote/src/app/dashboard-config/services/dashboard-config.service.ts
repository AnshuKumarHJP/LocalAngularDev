import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { 
  Widget, 
  LibraryWidget, 
  DashboardLayout, 
  Role, 
  DataSource, 
  Metric, 
  PermissionMatrix,
  CanvasSettings 
} from '../models/dashboard.interfaces';

@Injectable({
  providedIn: 'root'
})
export class DashboardConfigService {

  // MOCK DATA (to be replaced with actual HTTP calls in Phase 3)

  private mockRoles: Role[] = [
    { id: '1', name: 'Manager Head', activeUsersCount: 3 },
    { id: '2', name: 'HR Manager', activeUsersCount: 12 },
    { id: '3', name: 'Area Manager', activeUsersCount: 22 },
    { id: '4', name: 'Resional Manager', activeUsersCount: 8 }
  ];

  private mockLibraryWidgets: LibraryWidget[] = [
    { type: 'container', id: 'container_div', name: 'Container / Div', icon: 'pi pi-box', color: '#64748B', bg: '#F1F5F9', category: 'Structure', isContainer: true, children: [] },
    
    // Core HR
    { type: 'attendance', id: 'attendance_widget', name: 'Attendance Overview', icon: 'pi pi-calendar-times', color: '#6366F1', bg: '#F5F3FF', category: 'Core HR' },
    { type: 'pending-requests', id: 'pending_requests', name: 'Pending Requests', icon: 'pi pi-bell', color: '#F59E0B', bg: '#FFFBEB', category: 'Core HR' },
    { type: 'employee-retention', id: 'employee_retention', name: 'Employee Retention', icon: 'pi pi-users', color: '#10B981', bg: '#ECFDF5', category: 'Core HR' },
    { type: 'gender-diversity', id: 'gender_diversity', name: 'Gender Diversity', icon: 'pi pi-chart-pie', color: '#F472B6', bg: '#FDF2F8', category: 'Core HR' },
    { type: 'hire-vs-exit', id: 'hire_vs_exit', name: 'Hire Vs Exit', icon: 'pi pi-arrow-right-arrow-left', color: '#60A5FA', bg: '#EFF6FF', category: 'Core HR' },
    
    // Analytics & Charts
    { type: 'analytics', id: 'analytics_widget', name: 'Analytics Board', icon: 'pi pi-chart-line', color: '#8B5CF6', bg: '#F5F3FF', category: 'Analytics' },
    { type: 'pending-requests-chart', id: 'pending_requests_chart', name: 'Requests Chart', icon: 'pi pi-chart-bar', color: '#F97316', bg: '#FFF7ED', category: 'Analytics' },
    { type: 'heat-map', id: 'heat_map', name: 'Heat Map', icon: 'pi pi-th-large', color: '#EF4444', bg: '#FEF2F2', category: 'Analytics' },
    
    // Financial & Operations
    { type: 'budget-list', id: 'budget_list', name: 'Budget Status', icon: 'pi pi-wallet', color: '#14B8A6', bg: '#F0FDFA', category: 'Operations' },
    { type: 'payout-overview', id: 'payout_overview', name: 'Payout Overview', icon: 'pi pi-money-bill', color: '#84CC16', bg: '#F7FEE7', category: 'Operations' },
    { type: 'store-status', id: 'store_status', name: 'Store Status', icon: 'pi pi-shopping-cart', color: '#06B6D4', bg: '#ECFEFF', category: 'Operations' },

    // Generic Data Elements
    { type: 'metric-card', id: 'metric_card', name: 'KPI Metric', icon: 'pi pi-percentage', color: '#A855F7', bg: '#FAF5FF', category: 'Data' },
    { type: 'metrics-bar', id: 'metrics_bar', name: 'Metrics Bar', icon: 'pi pi-window-maximize', color: '#3B82F6', bg: '#EFF6FF', category: 'Data' }
  ];

  private mockDataSources: DataSource[] = [
    { id: 'ds_1', name: 'HRMS - Employees' },
    { id: 'ds_2', name: 'Leave & Attendance API' },
    { id: 'ds_3', name: 'Payout Operations DB' },
    { id: 'ds_4', name: 'Store Budget Analytics' }
  ];

  private mockMetrics: Metric[] = [
    { id: 'm_1', name: 'Total Count', dataSourceId: 'ds_1' },
    { id: 'm_2', name: 'Attendance Percentage', dataSourceId: 'ds_2' },
    { id: 'm_3', name: 'Pending Requests Count', dataSourceId: 'ds_2' },
    { id: 'm_4', name: 'Monthly Budget Difference', dataSourceId: 'ds_4' }
  ];

  private mockPermissions: PermissionMatrix[] = [
    { widgetType: 'kpi', widgetName: 'KPI Summary Cards', permissions: { 'HR Manager': true, 'Manager Head': true, 'Area Manager': true, 'Regional Manager': true } },
    { widgetType: 'line', widgetName: 'Sales & Revenue Chart', permissions: { 'HR Manager': false, 'Manager Head': true, 'Area Manager': true, 'Regional Manager': true } },
    { widgetType: 'feed', widgetName: 'Leave Operations Summary', permissions: { 'HR Manager': true, 'Manager Head': true, 'Area Manager': false, 'Regional Manager': false } },
    { widgetType: 'table', widgetName: 'Detailed Store Budgets', permissions: { 'HR Manager': false, 'Manager Head': true, 'Area Manager': true, 'Regional Manager': false } }
  ];

  // In-memory store for layouts
  private layoutsMap = new Map<string, DashboardLayout>();

  constructor() {
    this.initDefaultLayouts();
  }

  // --- API Methods ---

  getRoles(): Observable<Role[]> {
    return of(this.mockRoles).pipe(delay(200));
  }

  getWidgetLibrary(): Observable<LibraryWidget[]> {
    return of(this.mockLibraryWidgets).pipe(delay(200));
  }

  getDataSources(): Observable<DataSource[]> {
    return of(this.mockDataSources).pipe(delay(200));
  }

  getMetrics(dataSourceId?: string): Observable<Metric[]> {
    let metrics = this.mockMetrics;
    if (dataSourceId) {
      metrics = metrics.filter(m => m.dataSourceId === dataSourceId);
    }
    // Fallback if no matching metrics by ID in mock, just return all for backward compatibility in UI
    if (metrics.length === 0) {
       metrics = this.mockMetrics; 
    }
    return of(metrics).pipe(delay(200));
  }

  getPermissions(): Observable<PermissionMatrix[]> {
    return of(this.mockPermissions).pipe(delay(200));
  }

  getLayoutForRole(roleName: string): Observable<DashboardLayout> {
    const layout = this.layoutsMap.get(roleName);
    if (layout) {
      return of(layout).pipe(delay(300));
    }
    // Return an empty layout if none found
    return of({
      id: 'empty_' + Date.now(),
      roleId: roleName,
      widgets: [],
      canvasSettings: { padding: 24, gap: 20, bg: '#ffffff' },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }).pipe(delay(300));
  }

  saveLayout(roleName: string, layout: DashboardLayout): Observable<void> {
    this.layoutsMap.set(roleName, layout);
    console.log(`[DashboardConfigService] Layout saved for role: ${roleName}`, layout);
    return of(void 0).pipe(delay(500));
  }

  // Helper to initialize some mock layouts so it matches the hardcoded ones
  private initDefaultLayouts() {
    this.layoutsMap.set('HR Manager', {
      id: 'l_1',
      roleId: 'HR Manager',
      canvasSettings: { padding: 24, gap: 20, bg: '#ffffff' },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      widgets: [
        { id: 'kpi_1', type: 'kpi', title: 'Total Employees', value: '1,248', change: '12.5% vs last month', icon: 'pi pi-users', color: '#6366F1', bg: '#F8FAFF', widthClass: 'col-span-1', dataSource: 'HRMS - Employees', metric: 'Total Count', changeType: 'Percentage', comparisonPeriod: 'Last Month', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'kpi_2', type: 'kpi', title: 'Present Today', value: '1,156', change: '8.3% vs yesterday', icon: 'pi pi-check-circle', color: '#10B981', bg: '#ECFDF5', widthClass: 'col-span-1', dataSource: 'Leave & Attendance API', metric: 'Attendance Percentage', changeType: 'Percentage', comparisonPeriod: 'Yesterday', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'kpi_3', type: 'kpi', title: 'On Leave', value: '92', change: '3.2% vs yesterday', icon: 'pi pi-calendar', color: '#F59E0B', bg: '#FFFBEB', widthClass: 'col-span-1', dataSource: 'Leave & Attendance API', metric: 'Total Count', changeType: 'Percentage', comparisonPeriod: 'Yesterday', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'kpi_4', type: 'kpi', title: 'Open Requests', value: '27', change: '15.7% vs yesterday', icon: 'pi pi-file', color: '#EF4444', bg: '#FEF2F2', widthClass: 'col-span-1', dataSource: 'Leave & Attendance API', metric: 'Pending Requests Count', changeType: 'Percentage', comparisonPeriod: 'Yesterday', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'chart_1', type: 'line', title: 'Employee Trend', subtitle: 'Last 6 Months', icon: 'pi pi-chart-line', color: '#6366F1', bg: '#ffffff', widthClass: 'col-span-2', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'chart_2', type: 'donut', title: 'Department Distribution', subtitle: 'Total Employees', icon: 'pi pi-chart-pie', color: '#10B981', bg: '#ffffff', widthClass: 'col-span-2', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'list_1', type: 'feed', title: 'Recent Joiners', subtitle: 'May 28, 2026', icon: 'pi pi-user-plus', color: '#3B82F6', bg: '#ffffff', widthClass: 'col-span-1', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'list_2', type: 'progress', title: 'Leave Summary', subtitle: 'This Month', icon: 'pi pi-info-circle', color: '#A78BFA', bg: '#ffffff', widthClass: 'col-span-1', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'list_3', type: 'calendar', title: 'Upcoming Birthdays', subtitle: 'June 2026', icon: 'pi pi-gift', color: '#EC4899', bg: '#ffffff', widthClass: 'col-span-1', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' }
      ]
    });

    this.layoutsMap.set('Manager Head', {
      id: 'l_2',
      roleId: 'Manager Head',
      canvasSettings: { padding: 24, gap: 20, bg: '#ffffff' },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      widgets: [
        { id: 'kpi_1', type: 'kpi', title: 'Operational Budget', value: '$85,200', change: '4.2% under budget', icon: 'pi pi-percentage', color: '#3B82F6', bg: '#EFF6FF', widthClass: 'col-span-1', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'kpi_2', type: 'kpi', title: 'Total Hours Worked', value: '14,820 hrs', change: '1.2% vs last week', icon: 'pi pi-check-circle', color: '#10B981', bg: '#ECFDF5', widthClass: 'col-span-1', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'kpi_3', type: 'kpi', title: 'Active Stores', value: '43 / 45', change: '98% operational', icon: 'pi pi-users', color: '#818CF8', bg: '#F5F3FF', widthClass: 'col-span-1', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'kpi_4', type: 'kpi', title: 'Critical Tickets', value: '3 Open', change: 'Requires review', icon: 'pi pi-file', color: '#EF4444', bg: '#FEF2F2', widthClass: 'col-span-1', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'chart_1', type: 'line', title: 'Budget Allocation', subtitle: 'Current Financial Year', icon: 'pi pi-chart-line', color: '#3B82F6', bg: '#ffffff', widthClass: 'col-span-2', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'chart_2', type: 'bar', title: 'Region Operations Breakdown', subtitle: 'Overview', icon: 'pi pi-chart-bar', color: '#A78BFA', bg: '#ffffff', widthClass: 'col-span-2', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' }
      ]
    });

    this.layoutsMap.set('Area Manager', {
      id: 'l_3',
      roleId: 'Area Manager',
      canvasSettings: { padding: 24, gap: 20, bg: '#ffffff' },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      widgets: [
        { id: 'kpi_1', type: 'kpi', title: 'Assigned Stores', value: '12 Stores', change: 'All active', icon: 'pi pi-users', color: '#10B981', bg: '#ECFDF5', widthClass: 'col-span-2', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'kpi_2', type: 'kpi', title: 'Variance to Budget', value: '-$3,400', change: 'Favorable', icon: 'pi pi-percentage', color: '#FBBF24', bg: '#FFFBEB', widthClass: 'col-span-2', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'chart_1', type: 'area', title: 'Sales Performance', subtitle: 'Monthly Trend', icon: 'pi pi-map', color: '#818CF8', bg: '#ffffff', widthClass: 'col-span-4', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' }
      ]
    });

    this.layoutsMap.set('Regional Manager', {
      id: 'l_4',
      roleId: 'Regional Manager',
      canvasSettings: { padding: 24, gap: 20, bg: '#ffffff' },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      widgets: [
        { id: 'kpi_1', type: 'kpi', title: 'Assigned Stores', value: '12 Stores', change: 'All active', icon: 'pi pi-users', color: '#10B981', bg: '#ECFDF5', widthClass: 'col-span-2', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'kpi_2', type: 'kpi', title: 'Variance to Budget', value: '-$3,400', change: 'Favorable', icon: 'pi pi-percentage', color: '#FBBF24', bg: '#FFFBEB', widthClass: 'col-span-2', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' },
        { id: 'chart_1', type: 'area', title: 'Sales Performance', subtitle: 'Monthly Trend', icon: 'pi pi-map', color: '#818CF8', bg: '#ffffff', widthClass: 'col-span-4', radius: 'rounded-xl', shadow: 'shadow-sm', borderWidth: 'border-2', borderColor: '#e2e8f0' }
      ]
    });
  }
}
