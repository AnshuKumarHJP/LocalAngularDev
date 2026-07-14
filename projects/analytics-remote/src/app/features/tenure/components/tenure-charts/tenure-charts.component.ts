import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TenureService } from '../../services/tenure.service';

import { UiBarChartComponent } from '@shared';

@Component({
  selector: 'app-tenure-charts',
  standalone: true,
  imports: [CommonModule, UiBarChartComponent],
  templateUrl: './tenure-charts.component.html',
  styleUrls: ['./tenure-charts.component.scss']
})
export class TenureChartsComponent implements OnInit {
  chartsData: any = null;

  constructor(private tenureService: TenureService) {}

  ngOnInit() {
    this.chartsData = {
      brackets: [], entity: [], gender: [], type: []
    };

    const keys = Object.keys(this.chartsData);
    keys.forEach(key => {
      this.tenureService.getChartData(key).subscribe(d => this.chartsData[key] = d);
    });
  }
}
