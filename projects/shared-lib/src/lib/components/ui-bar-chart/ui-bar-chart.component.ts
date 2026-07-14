import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiCardComponent } from '../ui-card/ui-card.component';

export interface BarChartData {
  label: string;
  value: number;
  percentage?: number;
}

@Component({
  selector: 'app-ui-bar-chart',
  standalone: true,
  imports: [CommonModule, UiCardComponent],
  templateUrl: './ui-bar-chart.component.html',
  styleUrls: ['./ui-bar-chart.component.scss']
})
export class UiBarChartComponent {
  @Input() data: BarChartData[] = [];
  @Input() title: string = '';
  @Input() colorClass: string = 'bg-blue-dark';
  @Input() trackClass: string = 'bg-transparent';
  @Input() compact: boolean = false;
  @Input() showPercentage: boolean = true;
  @Input() widthMultiplier: number = 1;
}
