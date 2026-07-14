import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RetentionService } from '../../services/retention.service';

import { UiBarChartComponent } from '@shared';
import { UiCardComponent } from '@shared';

@Component({
  selector: 'app-retention-charts',
  standalone: true,
  imports: [CommonModule, UiBarChartComponent, UiCardComponent],
  templateUrl: './retention-charts.component.html',
  styleUrls: ['./retention-charts.component.scss']
})
export class RetentionChartsComponent implements OnInit {
  chartsData: any = null;

  constructor(private retentionService: RetentionService) {}

  ngOnInit() {
    this.chartsData = {
      activeHeadcountByEntity: [], hiringTrend: [], genderDistribution: [],
      employeeType: [], annualCtcBands: [], tenureDistribution: [],
      subEntityBreakdown: [], topDepartments: [], topLocations: [],
      exitsByMonth: [], joinersByQuarter: []
    };

    const keys = Object.keys(this.chartsData);
    keys.forEach(key => {
      this.retentionService.getChartData(key).subscribe(d => this.chartsData[key] = d);
    });
  }
}
