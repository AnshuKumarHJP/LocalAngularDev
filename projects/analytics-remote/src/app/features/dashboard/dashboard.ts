import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from './dashboard.service';
import { MetricCardComponent } from './components/metric-card/metric-card';
import { AttendanceWidgetComponent } from './components/attendance-widget/attendance-widget';
import { AnalyticsWidgetComponent } from './components/analytics-widget/analytics-widget';
import { HeatMapWidgetComponent } from './components/heat-map-widget/heat-map-widget';
import { BudgetListWidgetComponent } from './components/budget-list-widget/budget-list-widget';
import { PendingRequestsChartWidgetComponent } from './components/pending-requests-chart-widget/pending-requests-chart-widget';
import { EmployeeRetentionWidgetComponent } from './components/employee-retention-widget/employee-retention-widget';
import { GenderDiversityWidgetComponent } from './components/gender-diversity-widget/gender-diversity-widget';
import { PendingRequestsCardComponent } from './components/pending-requests-card/pending-requests-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    MetricCardComponent, 
    AttendanceWidgetComponent, 
    AnalyticsWidgetComponent,
    HeatMapWidgetComponent,
    BudgetListWidgetComponent,
    PendingRequestsChartWidgetComponent,
    EmployeeRetentionWidgetComponent,
    GenderDiversityWidgetComponent,
    PendingRequestsCardComponent
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent {
  dashboardService = inject(DashboardService);
  data = this.dashboardService.metrics;
}
