import { Type } from '@angular/core';

import { AnalyticsWidgetComponent } from '../components/analytics-widget/analytics-widget';
import { AttendanceWidgetComponent } from '../components/attendance-widget/attendance-widget';
import { BudgetListWidgetComponent } from '../components/budget-list-widget/budget-list-widget';
import { CollapsibleMetricsBarComponent } from '../components/collapsible-metrics-bar/collapsible-metrics-bar.component';
import { EmployeeRetentionWidgetComponent } from '../components/employee-retention-widget/employee-retention-widget';
import { GenderDiversityWidgetComponent } from '../components/gender-diversity-widget/gender-diversity-widget';
import { HeatMapWidgetComponent } from '../components/heat-map-widget/heat-map-widget';
import { HireVsExitWidgetComponent } from '../components/hire-vs-exit-widget/hire-vs-exit-widget';
import { MetricCardComponent } from '../components/metric-card/metric-card';
import { PayoutOverviewComponent } from '../components/payout-overview/payout-overview';
import { PendingRequestsCardComponent } from '../components/pending-requests-card/pending-requests-card';
import { PendingRequestsChartWidgetComponent } from '../components/pending-requests-chart-widget/pending-requests-chart-widget';
import { StoreStatusWidgetComponent } from '../components/store-status-widget/store-status-widget';

export const WIDGET_COMPONENT_REGISTRY: Record<string, Type<any>> = {
  'analytics': AnalyticsWidgetComponent,
  'attendance': AttendanceWidgetComponent,
  'budget-list': BudgetListWidgetComponent,
  'metrics-bar': CollapsibleMetricsBarComponent,
  'employee-retention': EmployeeRetentionWidgetComponent,
  'gender-diversity': GenderDiversityWidgetComponent,
  'heat-map': HeatMapWidgetComponent,
  'hire-vs-exit': HireVsExitWidgetComponent,
  'metric-card': MetricCardComponent,
  'payout-overview': PayoutOverviewComponent,
  'pending-requests': PendingRequestsCardComponent,
  'pending-requests-chart': PendingRequestsChartWidgetComponent,
  'store-status': StoreStatusWidgetComponent,
  
  // Aliases for mock default layouts
  'kpi': MetricCardComponent,
  'line': PendingRequestsChartWidgetComponent,
  'donut': GenderDiversityWidgetComponent,
  'feed': PendingRequestsCardComponent,
  'progress': EmployeeRetentionWidgetComponent,
  'calendar': AttendanceWidgetComponent,
  'bar': AnalyticsWidgetComponent,
  'area': StoreStatusWidgetComponent
};
