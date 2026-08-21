import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../dashboard.service';
import { SessionStorage } from '../../../core/services';
import { SkeletonModule } from 'primeng/skeleton';

export interface BudgetStore {
  id: string;
  name: string;
  rm: string;
  rmPhone: string;
  rmEmail: string;
  arm: string;
  armPhone: string;
  armEmail: string;
  score: number;
  total: number;
  diff: number | string;
  isOverBudget?: boolean;
}

export interface BudgetApiResponse {
  underBudget: number;
  overBudget: number;
  underBudgetStores: BudgetStore[];
  overBudgetStores: BudgetStore[];
}

@Component({
  selector: 'app-budget-list-widget',
  standalone: true,
  imports: [CommonModule, SkeletonModule],
  templateUrl: './budget-list-widget.html',
  styleUrl: './budget-list-widget.scss'
})
export class BudgetListWidgetComponent implements OnInit {
  @Input() FunctionId = 0;
  @Input() IsRegionalManager = false;
  @Input() IsAreaManager = false;
  @Input() IsHrManager = false;
  @Input() IsManagerHead = false;

  dashboardService = inject(DashboardService);
  sessionStorage = inject(SessionStorage);

  apiData: BudgetApiResponse = {
    underBudget: 0,
    overBudget: 0,
    underBudgetStores: [],
    overBudgetStores: []
  };
  
  activeTab: 'under' | 'over' = 'under';
  sortOrder: 'asc' | 'desc' = 'asc';
  isWidgetLoading = false;

  ngOnInit() {
    this.fetchBudgetStores();
  }

  fetchBudgetStores() {
    this.isWidgetLoading = true;
    let clientcontractSME = JSON.parse(this.sessionStorage.getSessionStorage("SME_ClientContract") || '{}');
    let clientContractId = clientcontractSME.Id || 0;
    let clientId = clientcontractSME.ClientId || 0;

    this.dashboardService.getBudgetStores(clientId, clientContractId, this.FunctionId).subscribe({
      next: (res: any) => {
        if (res?.Result) {
          try {
            const rawData = JSON.parse(res.Result);
            // console.log("rawData from budget api", rawData);
            
            const budgetJson = rawData.BudgetJSON || [];
            const mappedStores: BudgetStore[] = budgetJson.map((item: any) => ({
              id: item.StoreCode,
              name: item.StoreName,
              rm: item.RMName || item.rmName,
              rmPhone: item.RmMobile || item.RMMobile || item.rmMobile,
              rmEmail: item.RMEmail || item.rmEmail,
              arm: item.ARMName || item.armName,
              armPhone: item.ARMMobile || item.ArmMobile || item.armMobile,
              armEmail: item.ARMEmail || item.armEmail,
              score: item.BudgetFilled,
              total: item.Budget,
              diff: item.Variance,
              isOverBudget: item.IsOverBudget
            }));

            this.apiData = {
              underBudget: rawData.UnderBudgetCount || 0,
              overBudget: rawData.OverBudgetCount || 0,
              underBudgetStores: mappedStores.filter(s => !s.isOverBudget),
              overBudgetStores: mappedStores.filter(s => s.isOverBudget)
            };
          } catch (e) {
            console.error('Error parsing budget data:', e);
          }
        }
        this.isWidgetLoading = false;
      },
      error: (err: any) => {
        console.error('Error fetching budget data', err);
        this.isWidgetLoading = false;
      }
    });
  }

  setTab(tab: 'under' | 'over') {
    this.activeTab = tab;
  }

  toggleSort() {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
  }

  get currentStores() {
    let stores: BudgetStore[] = [];
    if (this.IsAreaManager) {
      stores = [...this.apiData.underBudgetStores, ...this.apiData.overBudgetStores];
    } else {
      stores = this.activeTab === 'under' ? this.apiData.underBudgetStores : this.apiData.overBudgetStores;
    }
    
    return stores.map(store => ({
      ...store,
      diffNum: typeof store.diff === 'string' ? parseFloat(store.diff) : store.diff
    })).sort((a, b) => {
      return this.sortOrder === 'asc' ? a.score - b.score : b.score - a.score;
    });
  }

  get tabs() {
    return [
      { id: 'under' as const, label: 'Under Budget', icon: 'pi-arrow-down', count: this.apiData.underBudget || 0 },
      { id: 'over' as const, label: 'Over Budget', icon: 'pi-arrow-up', count: this.apiData.overBudget || 0 }
    ];
  }

  getPercent(score: number, total: number): number {
    if (!total || total === 0) return 0;
    const pct = (score / total) * 100;
    return Math.min(pct, 100);
  }

  getOverPercent(total: number, score: number): number {
    if (!score || score === 0) return 0;
    const pct = (total / score) * 100;
    return Math.min(pct, 100);
  }
}
