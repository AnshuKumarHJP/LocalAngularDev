import { Component, OnInit, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { SkeletonModule } from 'primeng/skeleton';
import { DashboardService } from '../../dashboard.service';
import { SessionStorage } from '../../../core/services';

export interface HireExitCount {
  MonthStart: string;
  MonthEnd: string;
  HiringCount: number;
  ExitCount: number;
}

export interface HireExitSeries {
  label: string;
  color: string;
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor: string;
  borderRadius: number;
  borderSkipped: string | boolean;
  barThickness: number;
}

export interface HireExitApiResponse {
  HiringExitCounts: HireExitCount[];
  Series: HireExitSeries[];
}

@Component({
  selector: 'app-hire-vs-exit-widget',
  standalone: true,
  imports: [CommonModule, ChartModule, SkeletonModule],
  templateUrl: './hire-vs-exit-widget.html',
  styleUrl: './hire-vs-exit-widget.scss'
})
export class HireVsExitWidgetComponent implements OnInit {
  @Input() FunctionId = 0;
  chartData: any;
  chartOptions: any;
  dashboardService = inject(DashboardService);
  sessionStorage = inject(SessionStorage);
  pastmonths = 6;
  pastyears = 0;
  isWidgetLoading: boolean = false;

  ngOnInit() {
    this.initChartOptions();
    this.fetchChartData();
  }

  fetchChartData() {
    try {
      this.isWidgetLoading = true;
      let clientcontractSME = JSON.parse(this.sessionStorage.getSessionStorage("SME_ClientContract") || '{}');
      let clientContractId = clientcontractSME.Id || 0;
      let clientId = clientcontractSME.ClientId || 0;
      
      this.dashboardService.getHiringAndExitCounts(clientId, clientContractId, this.FunctionId, this.pastmonths, this.pastyears).subscribe({
        next: (res: any) => {
          if (res?.Result) {
            const resData = JSON.parse(res.Result);
            // console.log('HireVsExit resData API', resData);
            
            if (Array.isArray(resData) && resData.length > 0) {
              const apiData = resData[0] as HireExitApiResponse;
              const counts = apiData.HiringExitCounts || [];
              const series = apiData.Series || [];
              
              const labels = counts.map((item: HireExitCount) => {
                const date = new Date(item.MonthStart);
                const month = date.toLocaleString('default', { month: 'short' });
                const year = date.getFullYear().toString().slice(-2);
                return `${month} -${year}`;
              });
              
              const datasets: ChartDataset[] = series.map((s: HireExitSeries, index: number) => {
                const data = counts.map((item: HireExitCount) => index === 0 ? (item.HiringCount || 0) : (item.ExitCount || 0));
                
                return {
                  label: s.label,
                  data: data,
                  backgroundColor: s.color,
                  borderRadius: 4,
                  borderSkipped: 'bottom',
                  barThickness: 8
                };
              });
              
              this.chartData = {
                labels: labels,
                datasets: datasets
              };
            }
          }
          this.isWidgetLoading = false;
        },
        error: (err: any) => {
          console.error('Error fetching hire vs exit data', err);
          this.isWidgetLoading = false;
        }
      });
    } catch (e) {
      console.error('Session data not found', e);
      this.isWidgetLoading = false;
    }
  }

  initChartOptions() {

    this.chartOptions = {
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          align: 'center',
          labels: {
            usePointStyle: true,
            pointStyle: 'rectRounded',
            boxWidth: 8,
            boxHeight: 8,
            color: '#59596C',
            font: { family: 'Outfit, Inter, sans-serif', size: 11 },
            padding: 20
          }
        }
      },
      scales: {
        y: {
          min: 0,
          border: { display: true, color: '#e5e7eb' },
          ticks: {
            color: '#9CA3AF',
            font: { family: 'Outfit, Inter, sans-serif', size: 10 }
          },
          grid: { display: false }
        },
        x: {
          border: { display: true, color: '#e5e7eb' },
          ticks: {
            color: '#59596C',
            font: { family: 'Outfit, Inter, sans-serif', size: 10 },
            maxRotation: 45,
            minRotation: 45
          },
          grid: { display: false }
        }
      },
      maintainAspectRatio: false
    };
  }
}
