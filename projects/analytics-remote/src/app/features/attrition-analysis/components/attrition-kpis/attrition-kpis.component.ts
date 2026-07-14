import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttritionService, AttritionKpiData } from '../../services/attrition.service';

@Component({
  selector: 'app-attrition-kpis',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './attrition-kpis.component.html',
  styleUrls: ['./attrition-kpis.component.scss']
})
export class AttritionKpisComponent implements OnInit {
  kpiData: AttritionKpiData | null = null;

  constructor(private attritionService: AttritionService) {}

  ngOnInit() {
    this.attritionService.getKpis().subscribe(data => {
      this.kpiData = data;
    });
  }
}
