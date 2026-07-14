import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-gender-diversity-widget',
  standalone: true,
  imports: [CommonModule, ChartModule],
  templateUrl: './gender-diversity-widget.html',
  styleUrl: './gender-diversity-widget.scss'
})
export class GenderDiversityWidgetComponent implements OnInit {
  chartData: any;
  chartOptions: any;

  ngOnInit() {
    this.chartData = {
      labels: ['Male', 'Female', 'Others'],
      datasets: [
        {
          data: [1958, 870, 280],
          backgroundColor: ['#3ba3ff', '#f75da6', '#ccd2dc'],
          hoverBackgroundColor: ['#2992ee', '#e64c95', '#b9c0cc'],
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
}
