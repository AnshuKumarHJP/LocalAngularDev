import { Component, OnInit, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { SkeletonModule } from 'primeng/skeleton';
import { DashboardService } from '../../dashboard.service';
import { SessionStorage } from '../../../core/services';

export interface RetentionDataset {
  label: string;
  count: number;
  color: string;
}

@Component({
  selector: 'app-employee-retention-widget',
  standalone: true,
  imports: [CommonModule, ChartModule, SkeletonModule],
  templateUrl: './employee-retention-widget.html',
  styleUrl: './employee-retention-widget.scss'
})
export class EmployeeRetentionWidgetComponent implements OnInit {
  @Input() FunctionId = 0;
  @Input() IsRegionalManager: boolean = false;
  
  dashboardService = inject(DashboardService);
  sessionStorage = inject(SessionStorage);

  chartData: any;
  chartOptions: any;
  retentionData: RetentionDataset[] = [];
  totalEmployees: number = 0;
  isWidgetLoading: boolean = false;

  ngOnInit() {
    this.fetchRetentionData();
  }

  fetchRetentionData() {
    this.isWidgetLoading = true;
    let clientcontractSME = JSON.parse(this.sessionStorage.getSessionStorage("SME_ClientContract") || '{}');
    let clientContractId = clientcontractSME.Id || 0;
    let clientId = clientcontractSME.ClientId || 0;

    this.dashboardService.getEmployeeRetentionData(clientId, clientContractId, this.FunctionId).subscribe({
      next: (res: any) => {
        if (res?.Result) {
          try {
            const rawData = JSON.parse(res.Result);
            // console.log("rawData from retention api", rawData);
            
            this.retentionData = rawData.map((item: any) => ({
              label: item.Label || item.label || 'Unknown',
              count: parseInt(item.EmployeeCount || item.count || '0', 10),
              color: item.Color || item.color || '#6383fa'
            }));

            this.totalEmployees = rawData.total || this.retentionData.reduce((acc, curr) => acc + (curr.count || 0), 0);
            
            this.makeChart();
          } catch (e) {
            console.error('Error parsing retention data:', e);
          }
        }
        this.isWidgetLoading = false;
      },
      error: (err: any) => {
        console.error('Error fetching retention data', err);
        this.isWidgetLoading = false;
      }
    });
  }

  makeChart() {
    this.chartData = {
      labels: this.retentionData.map(item => item.label),
      datasets: [
        {
          data: this.retentionData.map(item => item.count),
          backgroundColor: this.retentionData.map(item => item.color),
          borderWidth: 1,
          borderColor: '#ffffff'
        }
      ]
    };

    this.chartOptions = {
      plugins: { legend: { display: false } },
      maintainAspectRatio: false
    };
  }
}
