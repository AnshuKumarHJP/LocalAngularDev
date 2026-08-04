import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard-data-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard-data-filters.html',
  styleUrl: './dashboard-data-filters.scss',
})
export class DashboardDataFiltersComponent {
  selectedWidget = 'Employee Trend';
  dataSource = 'HRMS - Employees API';
  metric = 'Total Headcount';
  aggregation = 'COUNT';
  timeRange = 'Last 6 Months';
  
  filters = [
    { field: 'Department', operator: 'Equals', value: 'Engineering' },
    { field: 'Status', operator: 'Equals', value: 'Active' }
  ];

  widgets = ['Total Employees', 'Present Today', 'Employee Trend', 'Department Distribution', 'Recent Joiners'];
  dataSources = ['HRMS - Employees API', 'Finance DB', 'Onboarding API', 'Attendance Service'];
  metrics = ['Total Headcount', 'Attrition Rate', 'New Joiners Count', 'Present Rate'];
  aggregations = ['SUM', 'AVG', 'COUNT', 'MIN', 'MAX'];
  timeRanges = ['Last 30 Days', 'Last 3 Months', 'Last 6 Months', 'Last 12 Months', 'Custom'];
  filterFields = ['Department', 'Gender', 'Status', 'Location', 'Designation'];
  operators = ['Equals', 'Not Equals', 'Contains', 'Greater Than', 'Less Than'];

  addFilter() {
    this.filters.push({ field: 'Location', operator: 'Equals', value: '' });
  }

  removeFilter(index: number) {
    this.filters.splice(index, 1);
  }
}
