import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-role-assignment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './role-assignment.html',
  styleUrl: './role-assignment.scss',
})
export class RoleAssignmentComponent {
  roles = [
    { name: 'Super Admin', users: 5, status: 'Active', assigned: true },
    { name: 'HR Manager', users: 12, status: 'Active', assigned: true },
    { name: 'HR Executive', users: 25, status: 'Active', assigned: true },
    { name: 'Employee', users: 1248, status: 'Active', assigned: false },
    { name: 'Manager', users: 156, status: 'Active', assigned: false },
    { name: 'Finance Manager', users: 8, status: 'Active', assigned: false },
    { name: 'Finance Executive', users: 16, status: 'Active', assigned: false }
  ];

  toggleAssignment(index: number) {
    this.roles[index].assigned = !this.roles[index].assigned;
  }
}
