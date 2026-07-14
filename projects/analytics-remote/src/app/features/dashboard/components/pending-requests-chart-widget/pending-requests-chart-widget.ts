import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { RadioButtonModule } from 'primeng/radiobutton';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pending-requests-chart-widget',
  standalone: true,
  imports: [CommonModule, ChartModule, RadioButtonModule, FormsModule],
  templateUrl: './pending-requests-chart-widget.html',
  styleUrl: './pending-requests-chart-widget.scss'
})
export class PendingRequestsChartWidgetComponent implements OnInit {
  selectedType: string = 'reportees';
  chartData: any;
  chartOptions: any;

  // Custom Chart.js canvas drawing plugin to draw values inside the bars matching design colors
  chartPlugins = [{
    id: 'customDataLabels',
    afterDatasetsDraw(chart: any) {
      const { ctx } = chart;
      ctx.save();
      const labelColors = ['#3c528f', '#8a501a', '#1e6b48', '#275c70'];
      
      chart.data.datasets.forEach((dataset: any, datasetIndex: number) => {
        const meta = chart.getDatasetMeta(datasetIndex);
        meta.data.forEach((bar: any, index: number) => {
          const value = dataset.data[index];
          ctx.fillStyle = labelColors[index] || '#464968';
          ctx.font = '600 12px "Outfit", "Inter", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          // Draw slightly inside the bar from the top
          const yPos = bar.y + 18;
          ctx.fillText(value.toString(), bar.x, yPos);
        });
      });
      ctx.restore();
    }
  }];

  ngOnInit() {
    this.chartData = {
      labels: ['Leave', 'Attd. Regua...', 'Onboarding', 'Transfers'],
      datasets: [
        {
          label: 'Requests',
          data: [78, 45, 85, 62],
          backgroundColor: ['#7595ff', '#ffaa66', '#61d8a3', '#6cbad4'],
          borderRadius: 20, // pill-round the top corners
          borderSkipped: 'bottom',
          barThickness: 28
        }
      ]
    };

    this.chartOptions = {
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          min: 0,
          max: 100,
          ticks: { 
            stepSize: 20, 
            color: '#9CA3AF', 
            font: { family: 'Outfit, Inter, sans-serif', size: 12 } 
          },
          grid: { color: '#F3F4F6', drawBorder: false }
        },
        x: {
          ticks: { 
            color: '#464968', 
            font: { family: 'Outfit, Inter, sans-serif', size: 12 } 
          },
          grid: { display: false }
        }
      },
      maintainAspectRatio: false
    };
  }
}
