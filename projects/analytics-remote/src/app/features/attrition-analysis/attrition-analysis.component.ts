import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttritionFiltersComponent } from './components/attrition-filters/attrition-filters.component';
import { AttritionKpisComponent } from './components/attrition-kpis/attrition-kpis.component';
import { AttritionChartsComponent } from './components/attrition-charts/attrition-charts.component';
import { AttritionTableComponent } from './components/attrition-table/attrition-table.component';

@Component({
  selector: 'app-attrition-analysis',
  standalone: true,
  imports: [CommonModule, AttritionFiltersComponent, AttritionKpisComponent, AttritionChartsComponent, AttritionTableComponent],
  templateUrl: './attrition-analysis.component.html',
  styleUrls: ['./attrition-analysis.component.scss']
})
export class AttritionAnalysisComponent {
  currentDate = new Date();
}
