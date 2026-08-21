import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pending-requests-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending-requests-card.html',
  styleUrl: './pending-requests-card.scss'
})
export class PendingRequestsCardComponent {
  @Input() FunctionId = 0;
  
  @Input() label: string = 'Pending Requests';
  @Input() value: number = 0;
  @Input() icon?: string;
  @Input() items: Array<{ count: number; label: string }> = [];
  @Output() itemClick = new EventEmitter<string>();

  isHovered: boolean = false;
}
