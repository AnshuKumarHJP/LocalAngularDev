import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttritionService } from '../../services/attrition.service';

import { UiBarChartComponent } from '@shared';
import { UiCardComponent } from '@shared';

@Component({
  selector: 'app-attrition-charts',
  standalone: true,
  imports: [CommonModule, UiBarChartComponent, UiCardComponent],
  templateUrl: './attrition-charts.component.html',
  styleUrls: ['./attrition-charts.component.scss']
})
export class AttritionChartsComponent implements OnInit {
  chartsData: any = null;

  constructor(private attritionService: AttritionService) {}

  ngOnInit() {
    // using direct subscribe since no delay is present, or simple object build
    this.chartsData = {
      month: [], entity: [], gender: [], tenure: [], momAttrition: []
    };
    
    this.attritionService.getChartData('month').subscribe(d => this.chartsData.month = d);
    this.attritionService.getChartData('entity').subscribe(d => this.chartsData.entity = d);
    this.attritionService.getChartData('gender').subscribe(d => this.chartsData.gender = d);
    this.attritionService.getChartData('tenure').subscribe(d => this.chartsData.tenure = d);
    this.attritionService.getChartData('momAttrition').subscribe(d => this.chartsData.momAttrition = d);
  }
}
