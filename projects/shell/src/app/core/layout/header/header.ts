import { Component, inject, CUSTOM_ELEMENTS_SCHEMA, HostListener, ViewChild, OnInit } from '@angular/core';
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
export class HeaderComponent implements OnInit {
  globalStore = inject(GlobalStoreService);
  
  showBackButton = false;
  pageTitle$ = of('Dashboard');
  LstAccessRoles = [{ Id: 1, Name: 'Manager Head' },{Id:2,Name:"HR Manager"},{Id:3,Name:"Area Manager"},{Id:4,Name:"Regional Manager"},];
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

  ngOnInit() {
    const savedRole = sessionStorage.getItem('activeRole');
    if (savedRole) {
      this.selectedRole = parseInt(savedRole, 10);
    }
    this.onChangeRole(this.selectedRole);
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 10;
  }

  goBack() {}
  onChangeRole(val: any) {
    const selectedRoleObj = this.LstAccessRoles.find(r => r.Id === val);
    if (selectedRoleObj) {
      sessionStorage.setItem('activeRole', val.toString());
      const currentUser = this.globalStore.user() || { name: 'Admin User' };
      this.globalStore.updateState({
        user: { ...currentUser, role: selectedRoleObj.Name }
      });
    }
  }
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
