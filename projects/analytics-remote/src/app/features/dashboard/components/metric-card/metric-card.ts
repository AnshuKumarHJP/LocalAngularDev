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
  @Input() value!: string | number;
  @Input() label!: string;
  @Input() subLabel?: string;
  @Input() icon!: string;
  @Input() colorScheme: string = 'blue';
}
