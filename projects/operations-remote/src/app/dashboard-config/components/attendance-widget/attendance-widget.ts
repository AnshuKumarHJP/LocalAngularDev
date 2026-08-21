import { Component, inject, OnInit, signal, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { SelectModule } from 'primeng/select';
import { CustomDatePickerComponent } from '../custom-datepicker/custom-datepicker';;
import { DashboardService } from '../../dashboard.service';
import { SessionStorage } from '../../../core/services';
import { FormsModule } from '@angular/forms';
import { SkeletonModule } from 'primeng/skeleton';
import { AttendanceDrawerComponent } from '../attendance-drawer/attendance-drawer';
import { OverviewPopupComponent } from '../../../shared/components/attendance-overview-popup/overview-popup';

@Component({
  selector: 'app-attendance-widget',
  standalone: true,
  imports: [CommonModule, ChartModule, SelectModule, CustomDatePickerComponent, FormsModule, SkeletonModule, AttendanceDrawerComponent, OverviewPopupComponent],
  templateUrl: './attendance-widget.html',
  styleUrl: './attendance-widget.scss'
})
export class AttendanceWidgetComponent implements OnInit {
  dashboardService = inject(DashboardService);
  sessionStorage = inject(SessionStorage);
  selectedDate: Date = new Date(); // Today
  currentTime: Date = new Date(); // Current time for display
  isWidgetLoading = false;

  @Input() IsManager = false;
  @Input() IsAreaManager = false;
  @Input() IsRegionalManager = false;
  @Input() IsHrManager = false;
  @Input() IsManagerHead = false;
  @Input() FunctionId: number = 0;


  // Tabs
  tabs: Array<{ id: 'Overall' | 'RM' | 'ARM' | 'State', label: string }> = [];
  activeTab: 'Overall' | 'RM' | 'State' | 'ARM' = 'Overall';

  isExpanded = false;
  isClosing = false;
  chartData: any;
  chartOptions: any;

  isDrawerVisible = false;
  drawerRmCode: string | null = null;
  drawerArmCode: string | null = null;

  openDrawer() {
    if (this.activeTab === 'RM') {
      this.drawerRmCode = this.selectedRm;
      this.drawerArmCode = null;
    } else if (this.activeTab === 'ARM') {
      this.drawerRmCode = this.selectedRmFilterForArm;
      this.drawerArmCode = this.selectedArm;
    } else {
      this.drawerRmCode = null;
      this.drawerArmCode = null;
    }
    
    this.isDrawerVisible = true;
  }

  // Datasets matching our dashboard metrics
  datasets = {
    Overall: {
      total: 0,
      punchedIn: { value: 0, percentage: 0, label: "Punched In", icon: "pi pi-check-circle", borderColor: "#bbf3d6", bgColor: "#ebfbf3", lableColor: "#21c586" },
      onLeave: { value: 0, percentage: 0, label: "On Leave", icon: "leave.svg", borderColor: "#e5e7eb", bgColor: "#f9fafb", lableColor: "#6b7280" },
      holiday: { value: 0, percentage: 0, label: "Holiday", icon: "holiday.svg", borderColor: "#e5e7eb", bgColor: "#f9fafb", lableColor: "#6b7280" },
      weekOff: { value: 0, percentage: 0, label: "Week Off", icon: "calender.svg", borderColor: "#e5e7eb", bgColor: "#f9fafb", lableColor: "#6b7280" },
      yetToPunch: { value: 0, percentage: 0, label: "Yet To Punch", icon: "yettobe.svg", borderColor: "#fecaca", bgColor: "#fff5f5", lableColor: "#ff6b6b" }
    },
    rmList: [] as any[],
    armList: [] as any[],
    rmDataList: [] as any[],
    armDataList: [] as any[]
  };

  selectedRm = this.datasets.rmList.length > 0 ? this.datasets.rmList[0].rmCode : '';
  selectedArm = this.datasets.armList.length > 0 ? this.datasets.armList[0].armCode : '';
  selectedRmFilterForArm = '0';
  currentData: any = this.datasets.Overall;

  refreshData() {
    this.isWidgetLoading = true;
    this.currentTime = new Date();
    this.fetchAttendanceAnalytics();

    setTimeout(() => {
      this.isWidgetLoading = false;
    }, 400); // Simulate widget refetching data
  }

  get rmListWithAll() {
    return [{ rmCode: '0', rmName: 'All RMs' }, ...this.datasets.rmList];
  }

  get filteredArmList() {
    if (this.selectedRmFilterForArm === '0') {
      return this.datasets.armList;
    }
    return this.datasets.armList.filter(arm => arm.rmCode === this.selectedRmFilterForArm);
  }

  onArmRmFilterChange() {
    const validArms = this.filteredArmList;
    const isCurrentArmValid = validArms.some(arm => arm.armCode === this.selectedArm);

    // Automatically select the first valid ARM if the current one doesn't belong to the new RM
    if (!isCurrentArmValid && validArms.length > 0) {
      this.selectedArm = validArms[0].armCode;
    } else if (validArms.length === 0) {
      this.selectedArm = '';
    }

    this.onFilterChange();
  }

  onSharedRmChange(value: string) {
    if (this.activeTab === 'RM') {
      this.selectedRm = value;
      this.onFilterChange();
    } else if (this.activeTab === 'ARM') {
      this.selectedRmFilterForArm = value;
      this.onArmRmFilterChange();
    }
  }

  ngOnInit() {
    this.initTabs();
    this.initChartOptions();
    this.updateChartData();
   this.fetchAttendanceAnalytics();
  }

  fetchAttendanceAnalytics() {
    this.isWidgetLoading = true;
    try {
      let clientcontractSME = JSON.parse(this.sessionStorage.getSessionStorage("SME_ClientContract") || '{}');
      let clientContractId = clientcontractSME.Id || 0;
      let clientId = clientcontractSME.ClientId || 0;

      // Format period as YYYY-MM-DD
      const date = this.selectedDate || new Date();
      let day = date.getDate().toString().padStart(2, '0');
      let month = (date.getMonth() + 1).toString().padStart(2, '0');
      let year = date.getFullYear();
      let period = `${year}-${month}-${day}`;

      this.dashboardService.getAttendanceAnalytics(clientId, clientContractId, period, this.FunctionId).subscribe({
        next: (res: any) => {
          this.isWidgetLoading = false;
          const resData = JSON.parse(res?.Result);
          // Preserve the default UI metadata (labels, icons, colors) when loading backend data
          let backendOverall = null;
          if (resData && resData.punchedIn) {
            backendOverall = resData;
          } else if (resData?.datasets) {
            backendOverall = resData.datasets.Overall;
          }
          
          if (backendOverall) {
            this.datasets.Overall = this.applyMetadata(backendOverall, this.datasets.Overall);
          }

          // Robustly map lists, checking both root and datasets, and handling potential PascalCase
          this.datasets.rmList = resData?.rmList || resData?.RMList || resData?.datasets?.rmList || resData?.datasets?.RMList || this.datasets.rmList;
          this.datasets.rmDataList = resData?.rmDataList || resData?.RMDataList || resData?.datasets?.rmDataList || resData?.datasets?.RMDataList || this.datasets.rmDataList;
          this.datasets.armList = resData?.armList || resData?.ARMList || resData?.datasets?.armList || resData?.datasets?.ARMList || this.datasets.armList;
          this.datasets.armDataList = resData?.armDataList || resData?.ARMDataList || resData?.datasets?.armDataList || resData?.datasets?.ARMDataList || this.datasets.armDataList;

          // Default selections
          if (this.datasets.rmList && this.datasets.rmList.length > 0) {
            this.selectedRm = this.datasets.rmList[0].rmCode;
          }
          this.selectedRmFilterForArm = '0';
          const validArms = this.filteredArmList;
          if (validArms && validArms.length > 0) {
            this.selectedArm = validArms[0].armCode;
          }

          // console.log("parsed attendance data", resData);
          // console.log("Overall", this.datasets.Overall);
          // console.log("rmList", this.datasets.rmList);
          // console.log("rmDataList", this.datasets.rmDataList);
          // console.log("armList", this.datasets.armList);
          // console.log("armDataList", this.datasets.armDataList);
          
          // Update the current data view and chart with the new API data
          this.updateCurrentData();
        },
        error: (err: any) => {
          this.isWidgetLoading = false;
          console.error("getAttendanceAnalytics Error:", err);
        }
      });
    } catch(e) {
      this.isWidgetLoading = false;
      console.error("Error calling getAttendanceAnalytics:", e);
    }
  }

  

  private initTabs(): void {
    if (this.IsManagerHead) {
      this.tabs = [
        { id: 'Overall', label: 'Overall' },
        { id: 'RM', label: 'RM' },
        { id: 'ARM', label: 'ARM' }
      ];
    } else if (this.IsHrManager) {
      this.tabs = [
        { id: 'Overall', label: 'Overall' },
        { id: 'State', label: 'State' }
      ];
    } else if (this.IsRegionalManager) {
      this.tabs = [
        { id: 'Overall', label: 'Overall' },
        { id: 'ARM', label: 'ARM' }
      ];
    } else if (this.IsAreaManager) {
      this.tabs = [
        { id: 'Overall', label: 'Overall' }
      ];
    } else {
      this.tabs = [
        { id: 'Overall', label: 'Overall' }
      ];
    }
    this.activeTab = 'Overall';
  }

  @Input() asPopupOnly: boolean = false;
  
  @Input() set popupVisible(val: boolean) {
    if (this.asPopupOnly) {
      if (val) {
        this.isExpanded = true;
        this.isClosing = false;
        // Fetch data when opened if it's acting solely as a popup
        if (!this.datasets.Overall) {
          this.fetchAttendanceAnalytics();
        }
      } else {
        if (this.isExpanded) {
          this.isClosing = true;
          setTimeout(() => {
            this.isExpanded = false;
            this.isClosing = false;
          }, 250);
        }
      }
    }
  }
  @Output() popupVisibleChange = new EventEmitter<boolean>();

  toggleExpand() {
    if (this.asPopupOnly) {
      this.popupVisibleChange.emit(false);
    } else {
      if (this.isExpanded && !this.isClosing) {
        this.isClosing = true;
        setTimeout(() => {
          this.isExpanded = false;
          this.isClosing = false;
        }, 250);
      } else if (!this.isExpanded) {
        this.isExpanded = true;
      }
    }
  }

  setTab(tab: 'Overall' | 'RM' | 'ARM' | 'State') {
    this.activeTab = tab;
    this.updateCurrentData();
  }

  onFilterChange() {
    this.updateCurrentData();
  }

  updateCurrentData() {
    if (this.activeTab === 'Overall' || this.activeTab === 'State') {
      this.currentData = this.datasets.Overall;
      this.updateChartData();
    } else if (this.activeTab === 'RM') {
      const activeRmObj = (this.datasets.rmDataList as any[])?.find((rm: any) => rm.rmCode === this.selectedRm) || this.datasets.rmDataList[0];
      this.currentData = this.applyMetadata(activeRmObj?.data?.summary, this.datasets.Overall);
      this.updateChartData();
    } else if (this.activeTab === 'ARM') {
      const activeArmObj = (this.datasets.armDataList as any[])?.find((arm: any) => arm.armCode === this.selectedArm) || this.datasets.armDataList[0];
      this.currentData = this.applyMetadata(activeArmObj?.data?.summary, this.datasets.Overall);
      this.updateChartData();
    }
  }

  private applyMetadata(targetObj: any, referenceObj: any): any {
    if (!targetObj || !referenceObj) return targetObj;
    const result = { ...targetObj };
    const keysToMap = ['punchedIn', 'onLeave', 'holiday', 'weekOff', 'yetToPunch'];
    
    keysToMap.forEach(key => {
      if (result[key] && referenceObj[key]) {
        result[key] = {
          ...referenceObj[key], // Inherit label, icon, colors from the Overall reference
          ...result[key],       // Override with the specific values/percentages from target
        };
      }
    });
    return result;
  }

  get activeRmStates() {
    const activeRmObj = (this.datasets.rmDataList as any[]).find((rm: any) => rm.rmCode === this.selectedRm) || this.datasets.rmDataList[0];
    return activeRmObj.data.states;
  }

  get allStates() {
    const statesList: any[] = [];
    (this.datasets.rmDataList as any[]).forEach((rm: any) => {
      if (rm.data && rm.data.states) {
        statesList.push(...rm.data.states);
      }
    });
    return statesList;
  }

  get activeArmData() {
    const activeArmObj = (this.datasets.armDataList as any[]).find((arm: any) => arm.armCode === this.selectedArm) || this.datasets.armDataList[0];
    return activeArmObj.data;
  }

  get legendItems() {
    const summaryMeta = this.datasets.Overall;
    const keys: Array<'punchedIn' | 'onLeave' | 'holiday' | 'weekOff' | 'yetToPunch'> = [
      'punchedIn', 'onLeave', 'holiday', 'weekOff', 'yetToPunch'
    ];

    return keys.map(key => {
      const meta = (summaryMeta as any)[key];
      const data = (this.currentData as any)[key];
      return {
        key,
        label: meta?.label || key,
        icon: meta?.icon || 'pi pi-calendar',
        borderColor: meta?.borderColor || '#efefef',
        bgColor: meta?.bgColor || '#f8f9fa',
        lableColor: meta?.lableColor || '#6b7280',
        value: data?.value ?? 0,
        percentage: data?.percentage ?? 0
      };
    });
  }

  initChartOptions() {
    this.chartOptions = {
      cutout: '68%',
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          enabled: true
        }
      }
    };
  }

  updateChartData() {
    this.chartData = {
      labels: ['Punched In', 'Yet to Punch', 'On Leave', 'Holiday', 'Week Off'],
      datasets: [
        {
          data: [
            this.currentData.punchedIn.value,
            this.currentData.yetToPunch.value,
            this.currentData.onLeave.value,
            this.currentData.holiday.value,
            this.currentData.weekOff.value
          ],
          backgroundColor: [
            '#21c586', // green
            '#ff6b6b', // red
            '#efefef', // light gray
            '#efefef', // light gray
            '#efefef'  // light gray
          ],
          hoverBackgroundColor: [
            '#1ca771',
            '#ff4c4c',
            '#e5e5e5',
            '#e5e5e5',
            '#e5e5e5'
          ],
          borderWidth: 4,
          borderColor: '#ffffff'
        }
      ]
    };
  }



  


}
