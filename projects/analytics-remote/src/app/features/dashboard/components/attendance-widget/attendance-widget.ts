import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { CustomDatePickerComponent } from '@shared';
import { DashboardService } from '../../dashboard.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-attendance-widget',
  standalone: true,
  imports: [CommonModule, ChartModule, CustomDatePickerComponent, FormsModule],
  templateUrl: './attendance-widget.html',
  styleUrl: './attendance-widget.scss'
})
export class AttendanceWidgetComponent implements OnInit {
  dashboardService = inject(DashboardService);
  
  selectedDate: Date = new Date(2026, 5, 12); // 12 Jun 2026
  
  // Tabs
  tabs: Array<{ id: 'Overall' | 'RM' | 'ARM', label: string }> = [
    { id: 'Overall', label: 'Overall' },
    { id: 'RM', label: 'RM' },
    { id: 'ARM', label: 'ARM' }
  ];
  activeTab: 'Overall' | 'RM' | 'ARM' = 'Overall';

  // Filter lists & selections
  rmList = ['Ramesh Kumar', 'Priya Patel', 'Suresh Iyer'];
  selectedRm = 'Ramesh Kumar';

  armList = ['Priya Patel', 'Rahul Sharma', 'Ravi Teja', 'Rajesh Kannan'];
  selectedArm = 'Priya Patel';
  selectedRmFilterForArm = 'All';

  // Datasets matching our dashboard metrics
  datasets = {
    Overall: {
      total: 3108,
      punchedIn: { value: 1913, percentage: 63 },
      onLeave: { value: 90, percentage: 2 },
      holiday: { value: 80, percentage: 1 },
      weekOff: { value: 478, percentage: 15 },
      yetToPunch: { value: 546, percentage: 18 }
    }
  };

  // Detailed mock data for RM View (Tamilnadu, Karnataka, etc.)
  rmDataMap: Record<string, {
    summary: any;
    states: Array<{
      name: string;
      total: number;
      punchedIn: number;
      yetToPunch: number;
      onLeave: number;
      holiday: number;
      weekOff: number;
      storesOpened: number;
      storesTotal: number;
    }>;
  }> = {
    'Ramesh Kumar': {
      summary: {
        total: 570,
        punchedIn: { value: 234, percentage: 41 },
        onLeave: { value: 45, percentage: 9 },
        holiday: { value: 12, percentage: 4 },
        weekOff: { value: 193, percentage: 41 },
        yetToPunch: { value: 3, percentage: 1 }
      },
      states: [
        { name: 'Tamilnadu', total: 55, punchedIn: 29, yetToPunch: 11, onLeave: 13, holiday: 0, weekOff: 13, storesOpened: 32, storesTotal: 42 },
        { name: 'Karnataka', total: 72, punchedIn: 36, yetToPunch: 8, onLeave: 16, holiday: 0, weekOff: 13, storesOpened: 42, storesTotal: 50 }
      ]
    },
    'Priya Patel': {
      summary: {
        total: 315,
        punchedIn: { value: 180, percentage: 57 },
        onLeave: { value: 20, percentage: 6 },
        holiday: { value: 5, percentage: 2 },
        weekOff: { value: 100, percentage: 32 },
        yetToPunch: { value: 10, percentage: 3 }
      },
      states: [
        { name: 'Kerala', total: 40, punchedIn: 25, yetToPunch: 5, onLeave: 5, holiday: 0, weekOff: 5, storesOpened: 15, storesTotal: 20 },
        { name: 'Andhra Pradesh', total: 60, punchedIn: 35, yetToPunch: 5, onLeave: 10, holiday: 0, weekOff: 10, storesOpened: 20, storesTotal: 25 }
      ]
    },
    'Suresh Iyer': {
      summary: {
        total: 410,
        punchedIn: { value: 210, percentage: 51 },
        onLeave: { value: 35, percentage: 9 },
        holiday: { value: 10, percentage: 2 },
        weekOff: { value: 140, percentage: 34 },
        yetToPunch: { value: 15, percentage: 4 }
      },
      states: [
        { name: 'Maharashtra', total: 80, punchedIn: 45, yetToPunch: 10, onLeave: 10, holiday: 0, weekOff: 15, storesOpened: 28, storesTotal: 35 },
        { name: 'Gujarat', total: 65, punchedIn: 30, yetToPunch: 10, onLeave: 10, holiday: 0, weekOff: 15, storesOpened: 22, storesTotal: 30 }
      ]
    }
  };

  // Detailed mock data for ARM View (Store lists)
  armDataMap: Record<string, {
    summary: any;
    storesOpened: number;
    storesYetToOpen: number;
    stores: Array<{
      code: string;
      name: string;
      total: number;
      punchedIn: number;
      yetToPunch: number;
      onLeave: number;
      holiday: number;
      weekOff: number;
    }>;
  }> = {
    'Priya Patel': {
      summary: {
        total: 12,
        punchedIn: { value: 8, percentage: 67 },
        onLeave: { value: 2, percentage: 17 },
        holiday: { value: 0, percentage: 0 },
        weekOff: { value: 1, percentage: 8 },
        yetToPunch: { value: 1, percentage: 8 }
      },
      storesOpened: 10,
      storesYetToOpen: 2,
      stores: [
        { code: 'HO087', name: 'GS Nexus Kormangala', total: 4, punchedIn: 2, yetToPunch: 1, onLeave: 1, holiday: 0, weekOff: 0 },
        { code: 'HO088', name: 'GS Phoenix Marketcity', total: 4, punchedIn: 4, yetToPunch: 0, onLeave: 0, holiday: 0, weekOff: 0 },
        { code: 'HO092', name: 'GS Forum Mall', total: 4, punchedIn: 3, yetToPunch: 1, onLeave: 0, holiday: 0, weekOff: 0 }
      ]
    },
    'Rahul Sharma': {
      summary: {
        total: 16,
        punchedIn: { value: 10, percentage: 62 },
        onLeave: { value: 2, percentage: 12 },
        holiday: { value: 0, percentage: 0 },
        weekOff: { value: 2, percentage: 12 },
        yetToPunch: { value: 2, percentage: 12 }
      },
      storesOpened: 12,
      storesYetToOpen: 4,
      stores: [
        { code: 'HO101', name: 'GS Anna Nagar', total: 8, punchedIn: 5, yetToPunch: 1, onLeave: 1, holiday: 0, weekOff: 1 },
        { code: 'HO102', name: 'GS T Nagar', total: 8, punchedIn: 5, yetToPunch: 1, onLeave: 1, holiday: 0, weekOff: 1 }
      ]
    },
    'Ravi Teja': {
      summary: {
        total: 8,
        punchedIn: { value: 5, percentage: 62 },
        onLeave: { value: 1, percentage: 12 },
        holiday: { value: 0, percentage: 0 },
        weekOff: { value: 1, percentage: 12 },
        yetToPunch: { value: 1, percentage: 12 }
      },
      storesOpened: 6,
      storesYetToOpen: 2,
      stores: [
        { code: 'HO110', name: 'GS Gachibowli', total: 4, punchedIn: 2, yetToPunch: 1, onLeave: 1, holiday: 0, weekOff: 0 },
        { code: 'HO111', name: 'GS Hitech City', total: 4, punchedIn: 3, yetToPunch: 0, onLeave: 0, holiday: 0, weekOff: 1 }
      ]
    },
    'Rajesh Kannan': {
      summary: {
        total: 12,
        punchedIn: { value: 8, percentage: 67 },
        onLeave: { value: 1, percentage: 8 },
        holiday: { value: 1, percentage: 8 },
        weekOff: { value: 1, percentage: 8 },
        yetToPunch: { value: 1, percentage: 8 }
      },
      storesOpened: 9,
      storesYetToOpen: 3,
      stores: [
        { code: 'HO120', name: 'GS Velacherry', total: 6, punchedIn: 4, yetToPunch: 1, onLeave: 0, holiday: 1, weekOff: 0 },
        { code: 'HO121', name: 'GS Pondy Bazaar', total: 6, punchedIn: 4, yetToPunch: 0, onLeave: 1, holiday: 0, weekOff: 1 }
      ]
    }
  };

  currentData = this.datasets.Overall;
  chartData: any;
  chartOptions: any;

  ngOnInit() {
    this.initChartOptions();
    this.updateChartData();
  }

  isExpanded = false;

  toggleExpand() {
    this.isExpanded = !this.isExpanded;
  }

  setTab(tab: 'Overall' | 'RM' | 'ARM') {
    this.activeTab = tab;
    this.updateCurrentData();
  }

  onFilterChange() {
    this.updateCurrentData();
  }

  updateCurrentData() {
    if (this.activeTab === 'Overall') {
      this.currentData = this.datasets.Overall;
      this.updateChartData();
    } else if (this.activeTab === 'RM') {
      const activeRm = this.rmDataMap[this.selectedRm] || this.rmDataMap['Ramesh Kumar'];
      this.currentData = activeRm.summary;
    } else if (this.activeTab === 'ARM') {
      const activeArm = this.armDataMap[this.selectedArm] || this.armDataMap['Priya Patel'];
      this.currentData = activeArm.summary;
    }
  }

  get activeRmStates() {
    return (this.rmDataMap[this.selectedRm] || this.rmDataMap['Ramesh Kumar']).states;
  }

  get activeArmData() {
    return this.armDataMap[this.selectedArm] || this.armDataMap['Priya Patel'];
  }

  get legendItems() {
    return [
      { label: 'Punched In', icon: 'pi pi-check-circle text-[#21c586]', bgClass: 'bg-[#ebfbf3] border-[#bbf3d6]', data: this.currentData.punchedIn },
      { label: 'On Leave', icon: 'pi pi-ban text-gray-400', bgClass: 'bg-[#f4f5f7] border-transparent', data: this.currentData.onLeave },
      { label: 'Holiday', icon: 'pi pi-umbrella text-gray-400', bgClass: 'bg-[#f4f5f7] border-transparent', data: this.currentData.holiday },
      { label: 'Week Off', icon: 'pi pi-calendar text-gray-400', bgClass: 'bg-[#f4f5f7] border-transparent', data: this.currentData.weekOff },
      { label: 'Yet to Punch', icon: 'pi pi-hourglass text-[#ff6b6b]', bgClass: 'bg-[#fef2f2] border-[#fecaca]', data: this.currentData.yetToPunch }
    ];
  }

  initChartOptions() {
    this.chartOptions = {
      cutout: '75%',
      plugins: {
        legend: {
          display: false // We use our custom HTML legend
        },
        tooltip: {
          enabled: true
        }
      }
    };
  }

  updateChartData() {
    this.chartData = {
      labels: ['Punched In', 'On Leave', 'Holiday', 'Week Off', 'Yet to Punch'],
      datasets: [
        {
          data: [
            this.currentData.punchedIn.value, 
            this.currentData.onLeave.value, 
            this.currentData.holiday.value, 
            this.currentData.weekOff.value, 
            this.currentData.yetToPunch.value
          ],
          backgroundColor: [
            '#21c586', // green
            '#efefef', // light gray
            '#efefef', // light gray
            '#efefef', // light gray
            '#ff6b6b'  // red
          ],
          hoverBackgroundColor: [
            '#1ca771',
            '#e5e5e5',
            '#e5e5e5',
            '#e5e5e5',
            '#ff4c4c'
          ],
          borderWidth: 0
        }
      ]
    };
  }
}
