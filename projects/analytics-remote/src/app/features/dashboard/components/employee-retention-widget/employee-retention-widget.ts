import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-employee-retention-widget',
  standalone: true,
  imports: [CommonModule, ChartModule],
  templateUrl: './employee-retention-widget.html',
  styleUrl: './employee-retention-widget.scss'
})
export class EmployeeRetentionWidgetComponent implements OnInit {
  chartData: any;
  chartOptions: any;

  ngOnInit() {
    this.chartData = {
      labels: ['0-6 months', '6-12 months', '1-3 years', '3-5 years', '5-7 years', '7+ years'],
      datasets: [
        {
          data: [311, 435, 902, 839, 466, 155],
          backgroundColor: ['#6383fa', '#f25aa2', '#6c5eff', '#ffa34e', '#63b4d4', '#60d4a0'],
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
