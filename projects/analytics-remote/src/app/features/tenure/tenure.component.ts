import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TenureFiltersComponent } from './components/tenure-filters/tenure-filters.component';
import { TenureKpisComponent } from './components/tenure-kpis/tenure-kpis.component';
import { TenureChartsComponent } from './components/tenure-charts/tenure-charts.component';
import { TenureTableComponent } from './components/tenure-table/tenure-table.component';

@Component({
  selector: 'app-tenure',
  standalone: true,
  imports: [CommonModule, TenureFiltersComponent, TenureKpisComponent, TenureChartsComponent, TenureTableComponent],
  templateUrl: './tenure.component.html',
  styleUrls: ['./tenure.component.scss']
})
export class TenureComponent {
  currentDate = new Date();
}
