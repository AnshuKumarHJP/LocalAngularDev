import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard-widgets',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard-widgets.html',
  styleUrl: './dashboard-widgets.scss',
})
export class DashboardWidgetsComponent {
  searchQuery = '';
  selectedCategory = 'All';
  categories = ['All', 'Data', 'Charts', 'Lists'];

  widgets = [
    { id: '1', name: 'Total Employees', category: 'Data', description: 'Displays total headcount with monthly growth metrics.', icon: 'pi pi-users', color: 'indigo' },
    { id: '2', name: 'Present Today', category: 'Data', description: 'Displays total employees present today with daily trend.', icon: 'pi pi-check-circle', color: 'emerald' },
    { id: '3', name: 'Employee Trend', category: 'Charts', description: 'Historical headcount growth trends over months.', icon: 'pi pi-chart-line', color: 'purple' },
    { id: '4', name: 'Department Distribution', category: 'Charts', description: 'Interactive breakdown of headcount by business division.', icon: 'pi pi-chart-pie', color: 'orange' },
    { id: '5', name: 'Recent Joiners', category: 'Lists', description: 'Displays list of newly hired employees and positions.', icon: 'pi pi-list', color: 'violet' },
    { id: '6', name: 'Leave Summary', category: 'Data', description: 'Circular overview of leave statuses (approved/pending/rejected).', icon: 'pi pi-calendar-times', color: 'pink' },
    { id: '7', name: 'Upcoming Birthdays', category: 'Lists', description: 'Celebration timeline of birthdays in the next 30 days.', icon: 'pi pi-gift', color: 'red' }
  ];

  get filteredWidgets() {
    return this.widgets.filter(widget => {
      const matchesSearch = widget.name.toLowerCase().includes(this.searchQuery.toLowerCase()) || 
                            widget.description.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCategory = this.selectedCategory === 'All' || widget.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }
}
