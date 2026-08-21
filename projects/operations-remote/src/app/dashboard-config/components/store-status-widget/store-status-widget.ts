import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../dashboard.service';
import { SkeletonModule } from 'primeng/skeleton';
import { SessionStorage } from '../../../core/services';
import { CustomDatePickerComponent } from '../custom-datepicker/custom-datepicker';
import { FormsModule } from '@angular/forms';
import { StoreStatusDrawerComponent } from '../store-status-drawer/store-status-drawer';

export interface EmployeeStoreData {
  code: string;
  name: string;
  total: number;
  opened: number;
}

export interface ManagerStoreData {
  code: string;
  name: string;
  address?: string;
  armCode?: string;
  total: number;
  punchedIn: number;
  yetToPunch: number;
  onLeave: number;
  holiday: number;
  weekOff: number;
}

export interface StoreStatusDatasets {
  openedCount: number;
  yetToOpenCount: number;
  employeeStoreData: EmployeeStoreData[];
  managerStoreData: ManagerStoreData[];
}

@Component({
  selector: 'app-store-status-widget',
  standalone: true,
  imports: [CommonModule, SkeletonModule, CustomDatePickerComponent, FormsModule, StoreStatusDrawerComponent],
  templateUrl: './store-status-widget.html',
  styleUrl: './store-status-widget.scss'
})
export class StoreStatusWidgetComponent {
    dashboardService = inject(DashboardService);
    private sessionStorage = inject(SessionStorage);
  
  @Input() FunctionId = 0;
  @Input() IsManager: boolean = false;
  @Input() IsAreaManager: boolean = false;
  @Input() IsRegionalManager: boolean = false;
  @Input() IsHrManager: boolean = false;
  @Input() IsManagerHead: boolean = false;

  clientContractId : number = 0;
  clientID : number = 0;
  period : string = "";
  
  currentDate = new Date(); // Defaults to today
  currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase();
  isWidgetLoading = false;
  sortOrder: 'asc' | 'desc' = 'asc';

  datasets: StoreStatusDatasets = {
    openedCount: 0,
    yetToOpenCount: 0,
    employeeStoreData: [],
    managerStoreData: []
  };

  // Drawer State
  isDrawerVisible = false;
  selectedArm: string = '';

  openDrawer(item?: EmployeeStoreData | ManagerStoreData) {
    if (item && 'code' in item) {
      // If clicking an ARM row, its 'code' is the armCode we want to filter by
      this.selectedArm = (item as any).code;
    }
    this.isDrawerVisible = true;
  }

  toggleSort() {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
  }


  ngOnInit() {
    this.fetchStoreOpeningStatusReport();
  }

  
  refreshData() {
    this.isWidgetLoading = true;
    this.fetchStoreOpeningStatusReport();
  }


  fetchStoreOpeningStatusReport(){
    this.isWidgetLoading = true;
    let clientcontractSME = JSON.parse(this.sessionStorage.getSessionStorage("SME_ClientContract") || '{}');
    this.clientContractId = clientcontractSME.Id || 0;
    this.clientID = clientcontractSME.ClientId || 0;
    
    // Format period as YYYY-MM-DD
    const date = this.currentDate ? new Date(this.currentDate) : new Date();
    let day = date.getDate().toString().padStart(2, '0');
    let month = (date.getMonth() + 1).toString().padStart(2, '0');
    let year = date.getFullYear();
    this.period = `${year}-${month}-${day}`;

    this.dashboardService.getStoreOpeningStatusReport(this.clientID, this.clientContractId, this.period, this.FunctionId).subscribe({
      next: (res: any) => {
        if (res?.Result) {
          try {
            const parsedData = JSON.parse(res.Result);
            // console.log('Dashboard Store Opening Status Report Data:', parsedData);
            this.datasets.openedCount = parsedData?.datasets?.openedCount;
            this.datasets.yetToOpenCount = parsedData?.datasets?.yetToOpenCount;
            this.datasets.employeeStoreData = parsedData?.datasets?.employeeStoreData;
            this.datasets.managerStoreData = parsedData?.datasets?.managerStoreData;
          } catch (e) {
            console.error('Error parsing dashboard store opening status report data:', e);
          }

        }
        this.isWidgetLoading = false;
      },
      error: (err: any) => {
        console.error('Error fetching dashboard store opening status report data', err);
        this.isWidgetLoading = false;
      }
    }); 
  }

  get openedCount() {
    return this.datasets .openedCount;
  }
  
  get yetToOpenCount() {
    return this.datasets .yetToOpenCount;
  }
  
  get storeData() {
    return [...(this.datasets.employeeStoreData || [])].sort((a, b) => {
      return this.sortOrder === 'asc' ? a.opened - b.opened : b.opened - a.opened;
    });
  }

  get managerStoreData() {
    return [...(this.datasets.managerStoreData || [])].sort((a, b) => {
      return this.sortOrder === 'asc' ? a.punchedIn - b.punchedIn : b.punchedIn - a.punchedIn;
    });
  }

  getNeatMax(rawMax: number): number {
    if (rawMax <= 4) return 4;
    if (rawMax <= 20) return 20;
    
    // Round up to the nearest multiple of 20 to ensure it always divides perfectly into 4 clean steps
    const remainder = rawMax % 20;
    return remainder === 0 ? rawMax : rawMax + (20 - remainder);
  }

  get maxManagerTotal() {
    const rawMax = Math.max(0, ...this.managerStoreData.map(s => s.total || 0));
    return this.getNeatMax(rawMax);
  }
  
  get maxStoreTotal() {
    const rawMax = Math.max(0, ...this.storeData.map(s => s.total || 0));
    return this.getNeatMax(rawMax);
  }

  // Dynamic X-axis steps based on neatly rounded max to keep it scalable
  get storeAxisSteps() {
    const step = this.maxStoreTotal / 4;
    return [0, step, step * 2, step * 3, step * 4];
  }

  get managerAxisSteps() {
    const step = this.maxManagerTotal / 4;
    return [0, step, step * 2, step * 3, step * 4];
  }
}
