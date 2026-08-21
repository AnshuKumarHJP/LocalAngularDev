import { Component, inject, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { CustomDatePickerComponent } from '../custom-datepicker/custom-datepicker';
import { DashboardService } from '../../dashboard.service';
import { SessionStorage } from '../../../core/services';


@Component({
  selector: 'app-analytics-widget',
  standalone: true,
  imports: [CommonModule, FormsModule, SelectModule, CustomDatePickerComponent],
  templateUrl: './analytics-widget.html',
  styleUrl: './analytics-widget.scss'
})
export class AnalyticsWidgetComponent implements OnInit {
  dashboardService = inject(DashboardService);
  sessionStorage = inject(SessionStorage);


  @Input() IsManager = false;
  @Input() IsAreaManager = false;
  @Input() IsRegionalManager = false;
  @Input() IsHrManager = false;
  @Input() IsManagerHead = false;
  @Input() FunctionId: number = 0;

  // Tabs
  tabs: Array<{ id: 'State' | 'AreaManager' | 'Store', label: string }> = [
    { id: 'State', label: 'State Wise' },
    { id: 'AreaManager', label: 'Area Manager Wise' },
    { id: 'Store', label: 'Store Wise' },
  ];
  activeTab: 'State' | 'AreaManager' | 'Store' = 'State';

  selectedDate: Date = new Date(); // Today

  datasets = {
    analytics: {
      newHires: 0,
      exits: 0,
      transfers: 0
    },
    areaManagerWiseData: [] as any,
    storeWiseData: [] as any,
    rmList: [] as any,
    stateWise: [] as any
  };

  selectedRm: string = 'All';
  stateWiseData = this.datasets.stateWise;
  areaManagerWiseData = this.datasets.areaManagerWiseData;

  ngOnInit() {
    if (this.IsAreaManager) {
      this.activeTab = 'Store';
    } else {
      this.activeTab = 'State';
    }
    this.fetchAnalyticsData();
  }

  get visibleTabs() {
    if (this.IsRegionalManager) {
      return [
        { id: 'State' as const, label: 'State Wise' },
        { id: 'AreaManager' as const, label: 'Area Manager Wise' }
      ];
    }
    // Default / IsManagerHead
    return [
      { id: 'State' as const, label: 'State Wise' },
      { id: 'AreaManager' as const, label: 'Area Manager Wise' }
    ];
  }

  setTab(tab: 'State' | 'AreaManager' | 'Store') {
    this.activeTab = tab;
  }

  onFilterChange() {
    this.fetchAnalyticsData();
  }

  fetchAnalyticsData() {
    try {
      let clientcontractSME = JSON.parse(this.sessionStorage.getSessionStorage("SME_ClientContract") || '{}');
      let clientContractId = clientcontractSME.Id || 0;
      let clientId = clientcontractSME.ClientId || 0;
      const month = this.selectedDate ? this.selectedDate.getMonth() + 1 : new Date().getMonth() + 1;
      const year = this.selectedDate ? this.selectedDate.getFullYear() : new Date().getFullYear();
      const armId = 0;

      this.dashboardService.getAnalyticsAndInsights(clientId, clientContractId, month, year, armId, this.FunctionId).subscribe({
        next: (res: any) => {
          if (res?.Result) {
            const resData = JSON.parse(res.Result);
            // console.log('Analytics resData', resData);
            const actualData = resData.datasets ? resData.datasets : resData;
            const fetchedRMs = actualData.rmList || [];
            this.datasets.rmList = [{ rmCode: 'All', rmName: 'All' }, ...fetchedRMs];
            this.datasets.analytics = actualData.analytics || this.datasets.analytics;
            this.datasets.areaManagerWiseData = actualData.areaManagerWiseData || [];
            this.datasets.storeWiseData = actualData.storeWiseData || [];
            this.datasets.stateWise = actualData.stateWise || [];

            if (this.datasets.rmList.length > 0 && (!this.selectedRm || !this.datasets.rmList.find((rm: any) => rm.rmCode === this.selectedRm))) {
              this.selectedRm = 'All';
            }
          }
        },
        error: (err: any) => {
          console.error('Error fetching analytics data', err);
        }
      });
    } catch (e) {
      console.error('Session data not found', e);
    }
  }

  get topStats() {
    const analytics = this.datasets.analytics;
    return [
      { label: 'New Hiring', value: analytics.newHires, icon: 'pi-user-plus', iconColorClass: 'text-green-500' },
      { label: 'Exits', value: analytics.exits, icon: 'pi-user-minus', iconColorClass: 'text-red-500' },
      { label: 'Transfers', value: analytics.transfers, icon: 'locationmap.svg', iconColorClass: 'bg-indigo-500' }
    ];
  }

  get currentTableData() {
    const selectedMonth = this.selectedDate ? this.selectedDate.getMonth() : -1;

    if (this.activeTab === 'State') {
      return this.datasets.stateWise
        .filter((item: any) => (this.selectedRm === 'All' || item.rmCode === this.selectedRm) && item.month === selectedMonth)
        .map((item: any) => ({
          label: item.state,
          newHiring: item.newHiring,
          exits: item.exits,
          transfers: item.transfers
        }));
    }
    if (this.activeTab === 'Store') {
      return this.datasets.storeWiseData
        .filter((item: any) => (this.selectedRm === 'All' || item.rmCode === this.selectedRm) && item.month === selectedMonth)
        .map((item: any) => ({
          label: `${item.storeCode.substring(0, 5)}... - ${item.storeName}`,
          newHiring: item.newHiring,
          exits: item.exits,
          transfers: item.transfers
        }));
    }
    return this.datasets.areaManagerWiseData.filter((item: any) => (this.selectedRm === 'All' || item.rmCode === this.selectedRm) && item.month === selectedMonth);
  }
}
