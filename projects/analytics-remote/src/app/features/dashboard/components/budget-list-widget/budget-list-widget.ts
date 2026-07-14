import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../dashboard.service';

@Component({
  selector: 'app-budget-list-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './budget-list-widget.html',
  styleUrl: './budget-list-widget.scss'
})
export class BudgetListWidgetComponent {
  dashboardService = inject(DashboardService);
  data = this.dashboardService.budgetedStores;
  
  activeTab: 'under' | 'over' = 'under';

  setTab(tab: 'under' | 'over') {
    this.activeTab = tab;
  }

  get currentStores() {
    return this.activeTab === 'under' ? this.data().underBudgetStores : this.data().overBudgetStores;
  }

  get tabs() {
    return [
      { id: 'under' as const, label: 'Under Budget', icon: 'pi-arrow-down', count: this.data().underBudget },
      { id: 'over' as const, label: 'Over Budget', icon: 'pi-arrow-up', count: this.data().overBudget }
    ];
  }
}
