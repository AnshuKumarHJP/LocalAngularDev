import { Component, inject, CUSTOM_ELEMENTS_SCHEMA, HostListener, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Button } from 'primeng/button';
import { Select } from 'primeng/select';
import { Avatar } from 'primeng/avatar';
import { Menu } from 'primeng/menu';
import { InputText } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { GlobalStoreService } from '@shared';
import { ThemeSettingsComponent } from '../theme-settings/theme-settings.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, Button, Select, Avatar, Menu, InputText, FormsModule, ThemeSettingsComponent],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HeaderComponent {
  globalStore = inject(GlobalStoreService);
  
  showBackButton = false;
  pageTitle$ = of('Dashboard');
  LstAccessRoles = [{ Id: 1, Name: 'Manager Head' }, { Id: 2, Name: 'Employee' }];
  selectedRole = 1;
  isLanguageSwitcherEnabled = false;

  @ViewChild('themeSettings') themeSettings!: ThemeSettingsComponent;

  userInitials = 'RV';
  menuItems = [
    { label: 'Profile', icon: 'pi pi-user' },
    { label: 'Settings', icon: 'pi pi-cog' },
    { label: 'Logout', icon: 'pi pi-sign-out' }
  ];
  isScrolled = false;

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 10;
  }

  goBack() {}
  onChangeRole(val: any) {}

  openThemeSettings() {
    console.log('Opening theme settings! ViewChild:', this.themeSettings);
    if (this.themeSettings) {
      this.themeSettings.open();
    } else {
      console.error('themeSettings ViewChild is undefined!');
    }
  }

  toggleSidebar() {
    this.globalStore.updateState({ sidebarExpanded: !this.globalStore.sidebarExpanded() });
  }
}
