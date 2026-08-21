import { Component, OnInit, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { SkeletonModule } from 'primeng/skeleton';
import { DashboardService } from '../../dashboard.service';
import { SessionStorage } from '../../../core/services';

export interface GenderDataset {
  label: string;
  value: number;
  bgcolor: string;
  hoverColor: string;
}

export interface GenderApiResponse {
  total: number;
  genderData: GenderDataset[];
}

export interface GenderChartData {
  totEmp: string;
  datasets: GenderDataset[];
}

export interface PChartData {
  labels: string[];
  datasets: {
    data: number[];
    backgroundColor: string[];
    hoverBackgroundColor: string[];
    borderWidth?: number;
  }[];
}

export interface PChartOptions {
  cutout?: string;
  plugins?: {
    legend?: {
      display?: boolean;
    };
  };
  maintainAspectRatio?: boolean;
}

@Component({
  selector: 'app-gender-diversity-widget',
  standalone: true,
  imports: [CommonModule, ChartModule, SkeletonModule],
  templateUrl: './gender-diversity-widget.html',
  styleUrl: './gender-diversity-widget.scss'
})
export class GenderDiversityWidgetComponent implements OnInit {
  dashboardService = inject(DashboardService);
  private sessionStorage = inject(SessionStorage);

  @Input() FunctionId = 0;
  @Input() layout: 'vertical' | 'horizontal' = 'vertical';

  clientContractId: number = 0;
  clientID: number = 0;
  rmId: number = 0;
  armId: number = 0;

  chartData: GenderChartData = { totEmp: '0', datasets: [] };
  
  pChartData: PChartData | undefined;
  chartOptions: PChartOptions | undefined;
  isWidgetLoading: boolean = false;

  ngOnInit() {
    this.fetchGenderData();
    this.makeChart();
  }

  fetchGenderData() {
    this.isWidgetLoading = true;
    let clientcontractSME = JSON.parse(this.sessionStorage.getSessionStorage("SME_ClientContract") || '{}');
    this.clientContractId = clientcontractSME.Id || 0;
    this.clientID = clientcontractSME.ClientId || 0;
    this.dashboardService.getGenderData(this.clientID, this.clientContractId, this.rmId, this.armId, this.FunctionId).subscribe({
      next: (res: any) => {
        if (res?.Result) {
          try {
            const parsedData = JSON.parse(res.Result) as GenderApiResponse;
            // console.log("parsedData from gender api", parsedData);
            this.chartData = {
              totEmp: parsedData?.total?.toString() || '0',
              datasets: parsedData?.genderData || []
            };
            
            this.makeChart();
          } catch (e) {
            console.error('Error parsing gender data:', e);
          }
        }
        this.isWidgetLoading = false;
      },
      error: (err: any) => {
        console.error('Error fetching gender data', err);
        this.isWidgetLoading = false;
      }
    });
  }
  makeChart() {
    if (!this.chartData || !this.chartData.datasets) return;

    const labels = this.chartData.datasets.map(d => d.label);
    const data = this.chartData.datasets.map(d => d.value);
    const bgColors = this.chartData.datasets.map(d => d.bgcolor);
    const hoverColors = this.chartData.datasets.map(d => d.hoverColor);

    this.pChartData = {
      labels: labels,
      datasets: [
        {
          data: data,
          backgroundColor: bgColors,
          hoverBackgroundColor: hoverColors,
          borderWidth: 0
        }
      ]
    };

    this.chartOptions = {
      cutout: '76%',
      plugins: {
        legend: { display: false }
      },
      maintainAspectRatio: false
    };
  }

  getPercentage(value: number): number {
    const total = parseInt(this.chartData?.totEmp || '0', 10);
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
  }
}