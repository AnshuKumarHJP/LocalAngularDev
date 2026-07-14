import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeadcountService, HeadcountDataPoint } from '../../services/headcount.service';

import { UiBarChartComponent } from '@shared';

@Component({
  selector: 'app-headcount-chart',
  standalone: true,
  imports: [CommonModule, UiBarChartComponent],
  templateUrl: './headcount-chart.component.html',
  styleUrls: ['./headcount-chart.component.scss']
})
export class HeadcountChartComponent implements OnChanges {
  @Input() activeTab = 'By Entity';
  dataPoints: HeadcountDataPoint[] = [];
  
  colorMap: { [key: string]: string } = {
    'By Entity': 'bg-blue-dark',
    'By Dept': 'bg-teal',
    'By Location': 'bg-blue-light',
    'By Type': 'bg-purple',
    'Joining Trend': 'bg-orange',
    'By Zone': 'bg-red',
    'By Level': 'bg-blue-dark',
    'By Age Group': 'bg-teal'
  };

  constructor(private headcountService: HeadcountService) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['activeTab']) {
      this.loadData();
    }
  }

  loadData() {
    this.headcountService.getChartData(this.activeTab).subscribe(data => {
      this.dataPoints = data;
    });
  }
}
