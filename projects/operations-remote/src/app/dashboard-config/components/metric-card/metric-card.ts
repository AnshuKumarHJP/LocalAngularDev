import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-metric-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './metric-card.html',
  styleUrl: './metric-card.scss'
})
export class MetricCardComponent {
  @Input() FunctionId = 0;
  
  @Input() label!: string;
  @Input() subLabel?: string;
  @Input() icon!: string;
  @Input() color: string = '#E0E7FF';
  @Input() iconColor: string = '#4F46E5';
  @Input() value: number | string = 0;
  @Input() isCurrency: boolean = false;
  @Input() bgColorClass?: string;
  @Input() iconColorClass?: string;
}
