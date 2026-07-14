import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpFiltersComponent } from './components/emp-filters/emp-filters.component';
import { EmpKpisComponent } from './components/emp-kpis/emp-kpis.component';
import { EmpChartsComponent } from './components/emp-charts/emp-charts.component';
import { EmpTableComponent } from './components/emp-table/emp-table.component';

@Component({
  selector: 'app-emp-master',
  standalone: true,
  imports: [CommonModule, EmpFiltersComponent, EmpKpisComponent, EmpChartsComponent, EmpTableComponent],
  templateUrl: './emp-master.component.html',
  styleUrls: ['./emp-master.component.scss']
})
export class EmpMasterComponent {
  currentDate = new Date();
  recordCount = 1509;
}
