import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-generic-chart-widget',
  imports: [],
  templateUrl: './generic-chart-widget.html',
  styleUrl: './generic-chart-widget.scss',
})
export class GenericChartWidgetComponent {
  @Input() FunctionId = 0;
}
