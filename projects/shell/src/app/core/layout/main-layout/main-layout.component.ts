import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header';
import { SidebarComponent } from '../sidebar/sidebar';
import { Toast } from 'primeng/toast';
import { SidebarService } from '../sidebar/sidebar.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    SidebarComponent,
    Toast
  ],
  template: `
    <div class="app-container" [class.sidebar-open]="sidebar.isOpen()">
        <app-header></app-header>
        <app-sidebar></app-sidebar>
        <main class="main-content">
            <router-outlet></router-outlet>
        </main>
        <p-toast />
    </div>
  `,
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent {
  protected sidebar = inject(SidebarService);
}
