import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pending-requests-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending-requests-card.html',
  styleUrl: './pending-requests-card.scss'
})
export class PendingRequestsCardComponent {
  @Input() value: number = 0;
  @Input() label: string = 'Pending Requests';
}
