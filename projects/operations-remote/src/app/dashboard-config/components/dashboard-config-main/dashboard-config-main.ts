import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard-config-main',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './dashboard-config-main.html',
  styleUrl: './dashboard-config-main.scss'
})
export class DashboardConfigMainComponent {
}

