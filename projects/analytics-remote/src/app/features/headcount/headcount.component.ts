import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeadcountFiltersComponent } from './components/headcount-filters/headcount-filters.component';
import { HeadcountTabsComponent } from './components/headcount-tabs/headcount-tabs.component';
import { HeadcountKpisComponent } from './components/headcount-kpis/headcount-kpis.component';
import { HeadcountChartComponent } from './components/headcount-chart/headcount-chart.component';
import { HeadcountTableComponent } from './components/headcount-table/headcount-table.component';

@Component({
  selector: 'app-headcount',
  standalone: true,
  imports: [CommonModule, HeadcountFiltersComponent, HeadcountTabsComponent, HeadcountKpisComponent, HeadcountChartComponent, HeadcountTableComponent],
  templateUrl: './headcount.component.html',
  styleUrls: ['./headcount.component.scss']
})
export class HeadcountComponent {
  currentDate = new Date();
  activeTab = 'By Entity';

  onTabChange(tab: string) {
    this.activeTab = tab;
  }
}
