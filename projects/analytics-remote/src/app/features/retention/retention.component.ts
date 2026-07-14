import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RetentionFiltersComponent } from './components/retention-filters/retention-filters.component';
import { RetentionKpisComponent } from './components/retention-kpis/retention-kpis.component';
import { RetentionChartsComponent } from './components/retention-charts/retention-charts.component';

@Component({
  selector: 'app-retention',
  standalone: true,
  imports: [CommonModule, RetentionFiltersComponent, RetentionKpisComponent, RetentionChartsComponent],
  templateUrl: './retention.component.html',
  styleUrls: ['./retention.component.scss']
})
export class RetentionComponent {
  currentDate = new Date();
}
