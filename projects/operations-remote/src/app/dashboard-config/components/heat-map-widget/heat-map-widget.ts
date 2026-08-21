import { Component, ChangeDetectorRef, inject, OnInit, Input } from '@angular/core';
import { OverviewPopupComponent } from '../../../shared/components/attendance-overview-popup/overview-popup';
import { CommonModule } from '@angular/common';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import INDIA_MAP_DATA from './india-map-data';
import { SkeletonModule } from 'primeng/skeleton';
import { DashboardService } from '../../dashboard.service';
import { SessionStorage } from '../../../core/services';


@Component({
  selector: 'app-heat-map-widget',
  standalone: true,
  imports: [CommonModule, SelectModule, DatePickerModule, FormsModule, SkeletonModule, OverviewPopupComponent],
  templateUrl: './heat-map-widget.html',
  styleUrl: './heat-map-widget.scss'
})
export class HeatMapWidgetComponent implements OnInit {

  dashboardService = inject(DashboardService);
  private sessionStorage = inject(SessionStorage);

  @Input() IsManager: boolean = false;
  @Input() IsAreaManager: boolean = false;
  @Input() IsRegionalManager: boolean = false;
  @Input() IsHrManager: boolean = false;
  @Input() IsManagerHead: boolean = false;
  @Input() FunctionId = 0;

  private cdr = inject(ChangeDetectorRef);
  isExpanded = false;
  indiaMap = INDIA_MAP_DATA;
  isWidgetLoading = false;
  clientContractId: number = 0;
  clientID: number = 0;
  PastMonths: number = 0;
  PastYears: number = 0;
  HeatMapMetric: string = '';


  metrics = [
    { label: 'New Hiring', value: 'New Hiring', colors: ['#D9F6EA', '#C9F2E1', '#A8EACF', '#87E2BD', '#66DAAB'] },
    { label: 'Exits', value: 'Exits', colors: ['#FFD5D5', '#FFBBBB', '#FE8686', '#FE5252', '#FD1D1D'] },
    { label: 'Transfers', value: 'Transfers', colors: ['#F1EEFF', '#DFDAFF', '#BCB1FF', '#9988FF', '#765FFF'] },
    { label: 'Under Budget Store', value: 'Under Budget Store', colors: ['#FFF4EA', '#FFE8D6', '#FFD2AD', '#FFBC84', '#FFA55B'] },
    { label: 'Over Budget Store', value: 'Over Budget Store', colors: ['#FCECFA', '#F9DAF5', '#F3B7EC', '#F0A5E7', '#EE94E2'] },
    { label: 'Store Punctuality', value: 'Store Punctuality', colors: ['#DFE7FF', '#CBD8FF', '#B7C9FF', '#A2B9FF', '#799BFF'] }
  ];
  selectedMetric = 'New Hiring';

  // Replaced static months with a dynamic Date object for the custom calendar picker
  selectedMonth: Date = new Date(2026, 6, 1); // Default to July 2026 for rich mock data

  filteredStateValues: Record<string, number> = {};
  filteredGridData: { name: string; value: number }[] = [];

  mockData: any[] = [
    { metric: 'New Hiring', month: 6, year: 2026, StateCode: 'MH', Name: 'Rajesh Kannan', Value: 42 },
    { metric: 'New Hiring', month: 6, year: 2026, StateCode: 'MH', Name: 'Sanjay Reddy', Value: 35 },
    { metric: 'New Hiring', month: 6, year: 2026, StateCode: 'KA', Name: 'Manoj Chatterjee', Value: 35 },
    { metric: 'New Hiring', month: 6, year: 2026, StateCode: 'GJ', Name: 'Krishna Moorthy', Value: 21 },
    { metric: 'New Hiring', month: 6, year: 2026, StateCode: 'PB', Name: 'Harish Bansal', Value: 85 },
    { metric: 'New Hiring', month: 6, year: 2026, StateCode: 'HR', Name: 'Ayesha Khan', Value: 15 },
    { metric: 'Exits', month: 6, year: 2026, StateCode: 'KA', Name: 'Rajesh Kannan', Value: 18 },
    { metric: 'Exits', month: 6, year: 2026, StateCode: 'MH', Name: 'Sanjay Reddy', Value: 12 },
    { metric: 'Exits', month: 6, year: 2026, StateCode: 'TN', Name: 'Neha Gupta', Value: 8 },
    { metric: 'Transfers', month: 6, year: 2026, StateCode: 'TN', Name: 'Gokul Kumar', Value: 20 },
    { metric: 'Transfers', month: 6, year: 2026, StateCode: 'MH', Name: 'Harish Bansal', Value: 15 },
    { metric: 'Under Budget Store', month: 6, year: 2026, StateCode: 'GJ', Name: 'Krishna Moorthy', Value: 30 },
    { metric: 'Under Budget Store', month: 6, year: 2026, StateCode: 'RJ', Name: 'Aarav Sharma', Value: 25 },
    { metric: 'Over Budget Store', month: 6, year: 2026, StateCode: 'KL', Name: 'Kishore Kumar', Value: 45 },
    { metric: 'Over Budget Store', month: 6, year: 2026, StateCode: 'WB', Name: 'Sanjay Reddy', Value: 35 },
    { metric: 'Store Punctuality', month: 6, year: 2026, StateCode: 'KL', Name: 'Rajesh Kannan', Value: 95 },
    { metric: 'Store Punctuality', month: 6, year: 2026, StateCode: 'TN', Name: 'Kishore Kumar', Value: 88 }
  ];

  ngOnInit() {
    // this.filterData(); // Commented out mock data, using API instead
    this.fetchDashboardHeatMapData();
  }


  fetchDashboardHeatMapData() {
    let clientcontractSME = JSON.parse(this.sessionStorage.getSessionStorage("SME_ClientContract"));
    this.clientContractId = clientcontractSME.Id;
    this.clientID = clientcontractSME.ClientId;
    const selectedDate = new Date(this.selectedMonth);
    this.PastMonths = selectedDate.getMonth();
    this.PastYears =selectedDate.getFullYear();
    this.HeatMapMetric = this.selectedMetric;

    this.dashboardService.getDashboardHeatMapData(this.clientID, this.clientContractId, this.FunctionId, this.PastMonths, this.PastYears, this.HeatMapMetric).subscribe({
      next: (res: any) => {
        if (res?.Result) {
          try {
            const parsedData = JSON.parse(res.Result);
            console.log('Dashboard Heat Map Data:', parsedData);
            
            this.filteredStateValues = {};
            this.filteredGridData = [];

            const statesArray = parsedData.States || parsedData.states || (Array.isArray(parsedData) ? parsedData : []);
            
            if (Array.isArray(statesArray) && statesArray.length > 0) {
              statesArray.forEach((item: any) => {
                let state = '';
                let name = '';
                
                if (this.IsRegionalManager) {
                  name = item.AreaManagerName || item.Name || item.name;
                } else {
                  state = item.stateCode || item.StateCode || item.State || item.state;
                  name = item.stateName || item.StateName || item.Name || item.name;
                }
                
                const value = item.MetricValue || item.Value || item.value || item.Count || item.count || 0;

                if (state) {
                  this.filteredStateValues[state.toUpperCase()] = (this.filteredStateValues[state.toUpperCase()] || 0) + value;
                }
                
                if (name) {
                  this.filteredGridData.push({ name: name, value: value });
                }
              });
            } else if (parsedData.grid || parsedData.Grid) {
              // Fallback if the backend actually returns a dictionary structure
              this.filteredStateValues = parsedData.states || parsedData.States || {};
              this.filteredGridData = parsedData.grid || parsedData.Grid || [];
            }
            this.cdr.detectChanges();
            this.isWidgetLoading = false;
          } catch (e) {
            console.error('Error parsing dashboard heat map data:', e);
            this.isWidgetLoading = false;
          }
        } else {
          this.isWidgetLoading = false;
        }
      },
      error: (err: any) => {
        console.error('Error fetching dashboard heat map data', err);
        this.isWidgetLoading = false;
      }
    });
  }

  filterData() {
    const month = this.selectedMonth.getMonth();
    const year = this.selectedMonth.getFullYear();

    // 1. Filter the single array mock data for the current active metric and date
    const filteredArray = this.mockData.filter(d =>
      d.metric === this.selectedMetric &&
      d.month === month &&
      d.year === year
    );

    this.filteredStateValues = {};
    this.filteredGridData = [];
    this.markers = []; // Reset markers

    // 2. Map the array into the map dictionary and grid list
    filteredArray.forEach((item: any) => {
      const state = item.StateCode;
      const name = item.Name;
      const value = item.Value;
      
      // Look for coordinates provided by API
      const mapX = item.x || item.X || item.MarkerX;
      const mapY = item.y || item.Y || item.MarkerY;

      if (state) {
        this.filteredStateValues[state.toUpperCase()] = (this.filteredStateValues[state.toUpperCase()] || 0) + value;
      }
      
      if (name) {
        this.filteredGridData.push({ name: name, value: value });
      }

      // If the API provided coordinates for this data point, plot it!
      if (mapX !== undefined && mapY !== undefined) {
        this.markers.push({ x: mapX, y: mapY });
      }
    });

    this.cdr.detectChanges();
  }

  get selectedMetricColors(): string[] {
    const metric = this.metrics.find(m => m.value === this.selectedMetric);
    return metric ? metric.colors : ['#E9F9F4', '#D4F1E8', '#A0E2CD', '#6EDAB9', '#26836D'];
  }

  // Dynamically calculate the color based on the value's position between min and max
  getColorForValue(value: number): string {
    if (value === undefined || value === null) return '#f5f6f8';

    // Determine the max value for the current metric to set the scale range
    const stateValues = Object.values(this.filteredStateValues);
    const gridValues = this.filteredGridData.map(g => g.value);
    const allValues = [...stateValues, ...gridValues];

    const max = allValues.length ? Math.max(...allValues) : 10;
    const min = 0; // Assuming 0 is the baseline

    const range = max - min;
    const colors = this.selectedMetricColors;

    if (range <= 0) return colors[0];

    // Map value to one of the 5 color buckets (0 to 4)
    let index = Math.floor(((value - min) / range) * 5);
    if (index >= 5) index = 4;
    if (index < 0) index = 0;

    return colors[index];
  }

  getStateColor(stateId: string): string {
    const val = this.filteredStateValues[stateId.toUpperCase()];
    if (val === undefined) return '#f5f6f8';
    return this.getColorForValue(val);
  }

  get currentGridData() {
    return this.filteredGridData.map(item => ({
      ...item,
      color: this.getColorForValue(item.value)
    }));
  }

  getSelectedMetricLabel(): string {
    return this.metrics.find(m => m.value === this.selectedMetric)?.label || '';
  }

  markers: {x: number, y: number}[] = [];

  onFilterChange() {
    this.isWidgetLoading = true;
    // this.filterData(); // Commented out mock data, using API instead
    this.fetchDashboardHeatMapData();
  }

  isClosing = false;

  toggleExpand() {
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
