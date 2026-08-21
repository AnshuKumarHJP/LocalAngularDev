import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DrawerModule } from 'primeng/drawer';
import { TableModule, Table } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SkeletonModule } from 'primeng/skeleton';

import { DynamicTableComponent } from '../../../shared/components/dynamic-table/dynamic-table';
import { DashboardService } from '../../dashboard.service';
import { SessionStorage } from '../../../core/services';

export interface EmployeeAttendanceData {
  id?: string;
  employeeid?: string;
  name?: string;
  role?: string;
  storeCode?: string;
  storeName?: string;
  city?: string;
  state?: string;
  region?: string;
  function?: string;
  punchedInTime?: string;
  avatar?: string;
  status?: string;
}

export interface AttendanceMatrix {
  label: 'Punched In' | 'On Leave' | 'Holiday' | 'Week-Off' | 'Yet to Punch In';
  count: number;
  percentage: number;
  color: string;
  bgColor: string;
  icon: string;
}

export interface AttendanceApiResponse {
  Result?: string;
}

@Component({
  selector: 'app-attendance-drawer',
  standalone: true,
  imports: [CommonModule, DrawerModule, TableModule, InputTextModule, FormsModule, ButtonModule, IconFieldModule, InputIconModule, SkeletonModule, DynamicTableComponent],
  templateUrl: './attendance-drawer.html',
  styleUrl: './attendance-drawer.scss'
})
export class AttendanceDrawerComponent implements OnInit, OnChanges {
  // ==========================================
  // Inputs & Outputs
  // ==========================================
  @Input() visible: boolean = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Input() selectedDate: Date = new Date();
  @Input() rmCode: string | null = null;
  @Input() armCode: string | null = null;
  @Input() functionId: number = 0;

  @ViewChild(DynamicTableComponent) dynamicTable!: DynamicTableComponent;

  // Stat Box data mimicking the widget
  stats: AttendanceMatrix[] = [
    { label: 'Punched In', count: 0, percentage: 0, color: '#2ACA90', bgColor: '#ebfbf5', icon: 'pi pi-check-circle' },
    { label: 'On Leave', count: 0, percentage: 0, color: '#9797A7', bgColor: '#f8f8f9', icon: 'pi pi-calendar-times' },
    { label: 'Holiday', count: 0, percentage: 0, color: '#9797A7', bgColor: '#f8f8f9', icon: 'pi pi-star' },
    { label: 'Week-Off', count: 0, percentage: 0, color: '#9797A7', bgColor: '#f8f8f9', icon: 'pi pi-calendar-minus' },
    { label: 'Yet to Punch In', count: 0, percentage: 0, color: '#ff6b6b', bgColor: '#FFD5D5', icon: 'pi pi-hourglass' }
  ];

  tableColumns = [
    { field: 'name', header: 'Employee', sortable: true, customTemplate: true, minWidth: '200px' },
    { field: 'storeCode', header: 'Store', sortable: true, customTemplate: true, minWidth: '200px' },
    { field: 'city', header: 'City', sortable: true, minWidth: '120px' },
    { field: 'state', header: 'State', sortable: true, minWidth: '120px' },
    { field: 'region', header: 'Region', sortable: true, minWidth: '100px' },
    { field: 'function', header: 'Function', sortable: true, minWidth: '100px' },
    { field: 'punchedInTime', header: 'Punched In', sortable: true, minWidth: '120px' }
  ];

  // ==========================================
  // Services & Injections
  // ==========================================
  dashboardService = inject(DashboardService);
  sessionStorage = inject(SessionStorage);

  // ==========================================
  // State & Properties
  // ==========================================
  employees: EmployeeAttendanceData[] | null = null;
  attendanceMatrix: AttendanceMatrix[] = this.stats;
  selectedFilter: string = 'Punched In';
  globalFilter: string = '';



  get tableValue(): EmployeeAttendanceData[] {
    return this.employees === null ? [] : this.employees;
  }

  ngOnInit(): void {
    if (this.visible) {
      this.fetchData();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && !changes['visible'].firstChange && changes['visible'].currentValue) {
      this.fetchData();
    }
  }

  fetchData(): void {
    try {
      this.employees = null;
      const clientcontractSME = JSON.parse(this.sessionStorage.getSessionStorage("SME_ClientContract") || '{}');
      const clientContractId: number = clientcontractSME.Id || 0;
      const clientId: number = clientcontractSME.ClientId || 0;

      const date: Date = this.selectedDate || new Date();
      const day: string = date.getDate().toString().padStart(2, '0');
      const month: string = (date.getMonth() + 1).toString().padStart(2, '0');
      const year: number = date.getFullYear();
      const period: string = `${year}-${month}-${day}`;
      const searchFilter = this.selectedFilter || 'Punched In';

      const rmId: number = this.rmCode && this.rmCode !== 'null' && String(this.rmCode).trim() !== '' ? Number(this.rmCode) : 0;
      const armId: number = this.armCode && this.armCode !== 'null' && String(this.armCode).trim() !== '' ? Number(this.armCode) : 0;

      this.dashboardService.getEmployeeAttendanceDetailedList(clientId, clientContractId, period, this.functionId, rmId, armId, searchFilter).subscribe({
        next: (res: AttendanceApiResponse) => {
          if (res?.Result) {
            const data = JSON.parse(res.Result);
            console.log('Attendance Drawer Data:', data);
            if (data?.Stats) {
              this.stats = data.Stats;
            }
            const employeeList = Array.isArray(data) ? data : data?.Employees;
            if (Array.isArray(employeeList)) {
              this.employees = employeeList.map((item: EmployeeAttendanceData) => ({
                id: item.employeeid || '',
                name: item.name || '-',
                role: item.role || '-',
                storeCode: item.storeCode || '-',
                storeName: item.storeName || '-',
                city: item.city || '-',
                state: item.state || '-',
                region: item.region || '-',
                function: item.function || '-',
                punchedInTime: item.punchedInTime || '-',
                avatar: item.avatar || '',
                status: this.mapStatus(item.status || '')
              }));
              console.log('Mapped Employees:', this.employees);
            }
          }
        },
        error: (err: unknown) => {
          console.error('Error fetching attendance drawer data:', err);
        }
      });
    } catch (e) {
      console.error(e);
    }
  }

  closeDrawer(): void {
    this.visible = false;
    this.visibleChange.emit(this.visible);
  }

  applyFilterGlobal($event: Event, stringVal: string): void {
    if (this.dynamicTable && this.dynamicTable.dt) {
      this.dynamicTable.dt.filterGlobal(($event.target as HTMLInputElement).value, stringVal);
    }
  }

  mapStatus(status: string): string {
    const s = (status || '').toLowerCase().trim();
    switch (s) {
      case 'punchin': return 'Punched In';
      case 'yet to punchin': return 'Yet to Punch In';
      case 'weekoff': return 'Week-Off';
      case 'holiday': return 'Holiday';
      case 'onleave': return 'On Leave';
      default: return status || 'Yet to Punch In';
    }
  }

  setFilter(status: string): void {
    if (this.selectedFilter === status) {
      this.selectedFilter = ''; // Toggle off
    } else {
      this.selectedFilter = status;
    }
    this.fetchData();
  }



  getInitials(name: string): string {
    if (!name) return '';
    const parts = name.split(' ');
    let initials = '';
    for (let i = 0; i < Math.min(2, parts.length); i++) {
      if (parts[i].length > 0) {
        initials += parts[i][0].toUpperCase();
      }
    }
    return initials;
  }
}
