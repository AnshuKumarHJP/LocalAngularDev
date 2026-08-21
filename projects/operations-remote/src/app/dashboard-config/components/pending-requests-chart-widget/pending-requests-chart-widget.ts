import { Component, OnInit, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { RadioButtonModule } from 'primeng/radiobutton';
import { FormsModule } from '@angular/forms';
import { DashboardService } from '../../dashboard.service';
import { SessionStorage } from '../../../core/services';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

export interface PendingRequestItem {
  label: string;
  value: number;
  color?: string;
}

export interface PendingRequestsData {
  myRequests: PendingRequestItem[];
  reporteesRequests: PendingRequestItem[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor: string[];
  borderRadius: number;
  borderSkipped: string | boolean;
  barThickness: number;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartOptions {
  plugins?: Record<string, unknown>;
  scales?: Record<string, unknown>;
  maintainAspectRatio?: boolean;
}

interface ChartMetaBar {
  x: number;
  y: number;
  base: number;
}

interface ChartInstance {
  ctx: CanvasRenderingContext2D;
  data: { datasets: ChartDataset[] };
  getDatasetMeta: (index: number) => { data: ChartMetaBar[] };
}

@Component({
  selector: 'app-pending-requests-chart-widget',
  standalone: true,
  imports: [CommonModule, ChartModule, RadioButtonModule, FormsModule, EmptyStateComponent],
  templateUrl: './pending-requests-chart-widget.html',
  styleUrl: './pending-requests-chart-widget.scss'
})
export class PendingRequestsChartWidgetComponent implements OnInit {
  @Input() FunctionId = 0;
  @Input() IsAreaManager = false;
  selectedType: 'my' | 'reportees' = 'reportees';
  chartData?: ChartData;
  chartOptions?: ChartOptions;

  dashboardService = inject(DashboardService);
  sessionStorage = inject(SessionStorage);

  // Custom Chart.js canvas drawing plugin to draw values inside the bars matching design colors
  chartPlugins = [{
    id: 'customDataLabels',
    afterDatasetsDraw(chart: ChartInstance) {
      const { ctx } = chart;
      ctx.save();
      
      chart.data.datasets.forEach((dataset: ChartDataset, datasetIndex: number) => {
        const meta = chart.getDatasetMeta(datasetIndex);
        meta.data.forEach((bar: ChartMetaBar, index: number) => {
          const value = dataset.data[index];
          ctx.fillStyle = '#59596C'; // consistent dark grey for all numbers
          ctx.font = '500 13px "Outfit", "Inter", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          // Draw slightly inside the bar from the top, or above if the bar is too short
          const barHeight = bar.base - bar.y;
          const yPos = barHeight < 30 ? bar.y - 12 : bar.y + 20;
          ctx.fillText(value.toString(), bar.x, yPos);
        });
      });
      ctx.restore();
    }
  }];

  ngOnInit() {
    if (this.IsAreaManager) {
      this.selectedType = 'my';
    }
    this.fetchPendingRequests();
    this.updateChartData();

    this.chartOptions = {
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          min: 0,
          border: { display: true, color: '#e5e7eb' },
          ticks: { 
            stepSize: 20, 
            color: '#9CA3AF', 
            font: { family: 'Outfit, Inter, sans-serif', size: 12 } 
          },
          grid: { display: false }
        },
        x: {
          border: { display: true, color: '#e5e7eb' },
          ticks: { 
            color: '#59596C', 
            font: { family: 'Outfit, Inter, sans-serif', size: 11 },
            maxRotation: 0,
            minRotation: 0
          },
          grid: { display: false }
        }
      },
      maintainAspectRatio: false
    };
  }

  pendingRequestsData: PendingRequestsData = {
    myRequests: [],
    reporteesRequests: []
  };

  selectType(type: 'my' | 'reportees') {
    this.selectedType = type;
    this.updateChartData();
  }

  updateChartData() {
    const dataObj = this.pendingRequestsData;
    const activeData = this.selectedType === 'my' ? dataObj.myRequests : dataObj.reporteesRequests;
    
    // Pure dynamic mapping of labels, values, and colors from array!
    this.chartData = {
      labels: activeData.map(item => item.label),
      datasets: [
        {
          label: 'Requests',
          data: activeData.map(item => item.value),
          backgroundColor: activeData.map(item => item.color || '#799BFF'),
          borderRadius: 10, // pill-round the top corners
          borderSkipped: 'bottom',
          barThickness: 36
        }
      ]
    };
  }

  hasData(): boolean {
    const dataArray = this.chartData?.datasets[0]?.data;
    if (!dataArray || dataArray.length === 0) return false;
    return dataArray.some((val: number) => val > 0);
  }

  fetchPendingRequests() {
    try {
      let clientcontractSME = JSON.parse(this.sessionStorage.getSessionStorage("SME_ClientContract") || '{}');
      let clientContractId = clientcontractSME.Id || 0;
      let clientId = clientcontractSME.ClientId || 0;
      
      this.dashboardService.getPendingRequestsCounts(clientId, clientContractId, this.FunctionId).subscribe({
        next: (res: any) => {
          if (res?.Result) {
            const data = JSON.parse(res.Result);
            console.log('Pending Requests Data:', data);
            
            if (data) {
              if (data.myRequests) this.pendingRequestsData.myRequests = data.myRequests;
              if (data.reporteesRequests) this.pendingRequestsData.reporteesRequests = data.reporteesRequests;
              this.updateChartData();
            }
          }
        },
        error: (err: unknown) => {
          console.error('Error fetching pending requests counts:', err);
        }
      });
    } catch (e: unknown) {
      console.error(e);
    }
  }
}
