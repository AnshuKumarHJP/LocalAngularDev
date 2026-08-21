import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-dashboard-skeleton',
  standalone: true,
  imports: [CommonModule, SkeletonModule],
  templateUrl: './dashboard-skeleton.html',
  styleUrl: './dashboard-skeleton.scss'
})
export class DashboardSkeletonComponent {
  @Input() FunctionId = 0;
  
  @Input() IsManager: boolean = false;
  @Input() userName: string = 'User';
}
