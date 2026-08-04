import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-permissions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './permissions.html',
  styleUrl: './permissions.scss',
})
export class PermissionsComponent {
  selectedRole = 'HR Manager';
  roles = ['Super Admin', 'HR Manager', 'HR Executive', 'Employee', 'Manager'];
  
  permissions = [
    { widget: 'Total Employees', view: true, edit: false, delete: false, export: true, drillDown: true },
    { widget: 'Present Today', view: true, edit: false, delete: false, export: true, drillDown: false },
    { widget: 'On Leave', view: true, edit: false, delete: false, export: false, drillDown: false },
    { widget: 'Open Requests', view: true, edit: true, delete: false, export: true, drillDown: true },
    { widget: 'Employee Trend', view: true, edit: false, delete: false, export: true, drillDown: true },
    { widget: 'Department Distribution', view: true, edit: false, delete: false, export: true, drillDown: false },
    { widget: 'Recent Joiners', view: true, edit: false, delete: false, export: false, drillDown: false },
    { widget: 'Leave Summary', view: true, edit: false, delete: false, export: true, drillDown: true },
    { widget: 'Upcoming Birthdays', view: true, edit: false, delete: false, export: false, drillDown: false }
  ];

  togglePermission(index: number, field: 'view' | 'edit' | 'delete' | 'export' | 'drillDown') {
    this.permissions[index][field] = !this.permissions[index][field];
  }
}
