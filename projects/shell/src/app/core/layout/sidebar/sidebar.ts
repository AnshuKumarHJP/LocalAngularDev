import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { Button } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { GlobalStoreService } from '@shared';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputText, Button, TooltipModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class SidebarComponent implements OnInit, OnDestroy {
  globalStore = inject(GlobalStoreService);
  router = inject(Router);
  isOpen = this.globalStore.sidebarExpanded;
  searchControl = new FormControl('');
  
  menuItems = signal([
    { id: 1, label: 'Dashboard', icon: 'pi pi-home', route: '/dashboard' },
    { 
      id: 2, 
      label: 'Dashboard Builder', 
      icon: 'pi pi-cog', 
      children: [
        { id: 21, label: 'Layout', icon: 'pi pi-desktop', route: '/dashboard-builder/layout' },
        { id: 22, label: 'Widgets', icon: 'pi pi-box', route: '/dashboard-builder/widgets' },
        { id: 23, label: 'Data & Filters', icon: 'pi pi-database', route: '/dashboard-builder/data-filters' },
        { id: 24, label: 'Role Assignment', icon: 'pi pi-users', route: '/dashboard-builder/role-assignment' },
        { id: 25, label: 'Permissions', icon: 'pi pi-lock', route: '/dashboard-builder/permissions' }
      ]
    },
    { id: 11, label: 'Employee Master', icon: 'pi pi-users', route: '/emp-master' },
    { id: 12, label: 'Attrition Analysis', icon: 'pi pi-chart-line', route: '/attrition-analysis' },
    { id: 13, label: 'Retention', icon: 'pi pi-star', route: '/retention' },
    { id: 14, label: 'Tenure Distribution', icon: 'pi pi-calendar-plus', route: '/tenure' },
    { id: 15, label: 'Headcount', icon: 'pi pi-users', route: '/headcount' },
    { id: 3, label: 'Onboarding', icon: 'pi pi-user-plus', 
      children:[ 
        { id: 31, label: 'Onboarding', icon: 'pi pi-user-plus', route: '/onboarding' },
        { id: 32, label: 'Offboarding', icon: 'pi pi-user-minus', route: '/offboarding' },
        { id: 33, label: 'Trackers', icon: 'pi pi-check', route: '/trackers' },
        { id: 34, label: 'Asset Management', icon: 'pi pi-desktop', route: '/asset-management' }
      ]
     },
    { id: 4, label: 'Attendance', icon: 'pi pi-calendar', route: '/attendance' },
    { id: 9, label: 'Generate Documents', icon: 'pi pi-file-export', route: '/generate' },
    { id: 10, label: 'Import Master', icon: 'pi pi-upload', route: '/import' },
    { 
      id: 99, 
      label: 'Reports', 
      icon: 'pi pi-chart-bar', 
      children: [
        { id: 991, label: 'Daily Report', icon: 'pi pi-file', route: '/reports/daily' },
        { id: 992, label: 'Weekly Summary', icon: 'pi pi-calendar', route: '/reports/weekly' }
      ]
    }
  ]);
  filteredMenuItems = signal(this.menuItems());
  floatingSubmenu = signal<any>(null);
  activeMenuId = 1; // Default to Dashboard
  activeParentId: number | null = null;
  
  private routerSub!: Subscription;
  private searchSub!: Subscription;
  private submenuTimeout: any;

  ngOnInit() {
    this.updateActiveMenu();
    this.routerSub = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateActiveMenu();
    });

    this.searchSub = this.searchControl.valueChanges.subscribe(term => {
      const search = (term || '').toLowerCase();
      if (!search) {
        this.filteredMenuItems.set(this.menuItems());
      } else {
        this.filteredMenuItems.set(
          this.menuItems().filter(item => item.label.toLowerCase().includes(search))
        );
      }
    });
  }

  ngOnDestroy() {
    if (this.routerSub) {
      this.routerSub.unsubscribe();
    }
    if (this.searchSub) {
      this.searchSub.unsubscribe();
    }
    if (this.submenuTimeout) {
      clearTimeout(this.submenuTimeout);
    }
  }

  updateActiveMenu() {
    const currentUrl = this.router.url;
    // Check main items and sub items
    let activeItem: any = null;
    let parentId: number | null = null;
    
    this.menuItems().forEach(item => {
      if (item.route && currentUrl.includes(item.route)) {
        activeItem = item;
        parentId = null;
      }
      if (item.children) {
        const subItem = item.children.find((child: any) => child.route && currentUrl.includes(child.route));
        if (subItem) {
          activeItem = subItem;
          parentId = item.id;
        }
      }
    });

    if (activeItem) {
      this.activeMenuId = activeItem.id;
      this.activeParentId = parentId;
    }
  }

  toggleSidebar() {
    this.globalStore.updateState({ sidebarExpanded: !this.isOpen() });
  }

  updateImgUrl(key: string) { return 'favicon.ico'; }
  
  hasChildren(item: any) { 
    return !!(item.children && item.children.length > 0); 
  }
  
  resolveMenuIcon(icon: string) { return icon; }
  
  onSidebarNavLeave() {
    if (this.submenuTimeout) clearTimeout(this.submenuTimeout);
    this.submenuTimeout = setTimeout(() => {
      this.floatingSubmenu.set(null);
    }, 400);
  }
  
  onRootItemEnter(item: any, event: MouseEvent) {
    if (this.submenuTimeout) clearTimeout(this.submenuTimeout);
    
    if (this.hasChildren(item)) {
      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      
      const estimatedHeight = 12 + (38 * item.children.length); // approx padding + item height
      const maxPanelHeight = Math.min(420, window.innerHeight * 0.72);
      const actualHeight = Math.min(estimatedHeight, maxPanelHeight);
      
      let topPosition = rect.top;
      if (topPosition + actualHeight > window.innerHeight - 20) {
        topPosition = window.innerHeight - actualHeight - 20;
      }
      topPosition = Math.max(10, topPosition);
      
      const arrowTop = (rect.top + rect.height / 2) - topPosition - 5;
      
      this.floatingSubmenu.set({
        parentId: item.id,
        items: item.children,
        top: topPosition,
        left: rect.right + 10,
        arrowTop: arrowTop
      });
    } else {
      this.floatingSubmenu.set(null);
    }
  }

  onRootItemLeave(item: any) {
    if (this.submenuTimeout) clearTimeout(this.submenuTimeout);
    this.submenuTimeout = setTimeout(() => {
      this.floatingSubmenu.set(null);
    }, 400);
  }
  
  onRootItemClick(item: any, event: any) {
    if (this.hasChildren(item)) {
      if (this.floatingSubmenu()?.parentId === item.id) {
        this.floatingSubmenu.set(null);
      } else {
        const target = event.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();
        
        const estimatedHeight = 12 + (38 * item.children.length);
        const maxPanelHeight = Math.min(420, window.innerHeight * 0.72);
        const actualHeight = Math.min(estimatedHeight, maxPanelHeight);
        
        let topPosition = rect.top;
        if (topPosition + actualHeight > window.innerHeight - 20) {
          topPosition = window.innerHeight - actualHeight - 20;
        }
        topPosition = Math.max(10, topPosition);
        
        const arrowTop = (rect.top + rect.height / 2) - topPosition - 5;

        this.floatingSubmenu.set({
          parentId: item.id,
          items: item.children,
          top: topPosition,
          left: rect.right + 10,
          arrowTop: arrowTop
        });
      }
      return;
    }
    this.activeMenuId = item.id;
    this.activeParentId = null;
    this.floatingSubmenu.set(null);
    if (item.route) {
      this.router.navigate([item.route]);
    }
  }
  
  onFloatingSubmenuEnter() {
    if (this.submenuTimeout) clearTimeout(this.submenuTimeout);
  }
  
  onFloatingSubmenuLeave() {
    if (this.submenuTimeout) clearTimeout(this.submenuTimeout);
    this.submenuTimeout = setTimeout(() => {
      this.floatingSubmenu.set(null);
    }, 400);
  }
  
  onSubmenuItemClick(item: any) {
    this.activeMenuId = item.id;
    this.activeParentId = this.floatingSubmenu()?.parentId;
    if (item.route) {
      this.router.navigate([item.route]);
    }
    this.floatingSubmenu.set(null);
  }
}
