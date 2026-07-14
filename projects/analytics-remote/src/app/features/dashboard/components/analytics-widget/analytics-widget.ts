import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomDatePickerComponent } from '@shared';
import { DashboardService } from '../../dashboard.service';

@Component({
  selector: 'app-analytics-widget',
  standalone: true,
  imports: [CommonModule, CustomDatePickerComponent],
  templateUrl: './analytics-widget.html',
  styleUrl: './analytics-widget.scss'
})
export class AnalyticsWidgetComponent {
  dashboardService = inject(DashboardService);
  
  // Tabs
  tabs: Array<{ id: 'State' | 'AreaManager', label: string }> = [
    { id: 'State', label: 'State Wise' },
    { id: 'AreaManager', label: 'Area Manager Wise' }
  ];
  activeTab: 'State' | 'AreaManager' = 'State';

  selectedDate: Date = new Date(2026, 5, 12); // Jun 2026

  stateWiseData = this.dashboardService.analytics().stateWise;
  
  areaManagerWiseData = [
    { label: 'Ramesh Kumar', newHiring: 45, exits: 30, transfers: 20 },
    { label: 'Priya Patel', newHiring: 55, exits: 42, transfers: 35 },
    { label: 'Rajesh Kannan', newHiring: 38, exits: 25, transfers: 18 },
    { label: 'Kishore Kumar', newHiring: 42, exits: 33, transfers: 22 }
  ];

  setTab(tab: 'State' | 'AreaManager') {
    this.activeTab = tab;
  }

  get topStats() {
    const analytics = this.dashboardService.analytics();
    return [
      { label: 'New Hires', value: analytics.newHires, icon: 'pi pi-user-plus text-green-500' },
      { label: 'Exits', value: analytics.exits, icon: 'pi pi-user-minus text-red-400' },
      { label: 'Transfers', value: analytics.transfers, icon: 'pi pi-sync text-blue-500' }
    ];
  }

  get currentTableData() {
    if (this.activeTab === 'State') {
      return this.dashboardService.analytics().stateWise.map(item => ({
        label: item.state,
        newHiring: item.newHiring,
        exits: item.exits,
        transfers: item.transfers
      }));
    }
    return this.areaManagerWiseData;
  }
}
