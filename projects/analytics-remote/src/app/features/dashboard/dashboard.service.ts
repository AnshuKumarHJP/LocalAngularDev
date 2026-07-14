import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  // Mocking the data seen in the Figma screenshot
  
  metrics = signal({
    reportees: { value: 10, label: 'Total Reportees', subLabel: 'Including 4 RMs', icon: 'pi pi-users', color: 'blue' },
    arms: { value: 43, label: 'Total ARMs', icon: 'pi pi-user', color: 'purple' },
    stores: { value: 1800, label: 'Total Stores', icon: 'pi pi-shop', color: 'pink' },
    employees: { value: 3108, label: 'Total Employees', icon: 'pi pi-users', color: 'orange' },
    pendingRequests: { value: 10, label: 'Pending Requests' }
  });

  attendanceSummary = signal({
    total: 3108,
    punchedIn: { value: 1913, percentage: 63 },
    onLeave: { value: 90, percentage: 2 },
    holiday: { value: 80, percentage: 1 },
    weekOff: { value: 478, percentage: 15 },
    yetToPunch: { value: 546, percentage: 18 }
  });

  analytics = signal({
    newHires: 180,
    exits: 170,
    transfers: 236,
    stateWise: [
      { state: 'Tamilnadu', newHiring: 60, exits: 52, transfers: 98 },
      { state: 'Karnataka', newHiring: 80, exits: 75, transfers: 65 },
      { state: 'Kerala', newHiring: 56, exits: 68, transfers: 92 },
      { state: 'Andhra', newHiring: 80, exits: 75, transfers: 65 }
    ]
  });

  budgetedStores = signal({
    underBudget: 30,
    overBudget: 12,
    underBudgetStores: [
      { id: 'HO028', name: 'Pondy Bazaar', rm: 'Ramesh Kumar', arm: 'Rajesh Kannan', score: 2, total: 5, diff: -3 },
      { id: 'HO029', name: 'Velacherry', rm: 'Ramesh Kumar', arm: 'Kishore Kumar', score: 1, total: 4, diff: -3 },
      { id: 'HO027', name: 'Adayar', rm: 'Priya Patel', arm: 'Ayesha Khan', score: 2, total: 4, diff: -2 },
      { id: 'HO027', name: 'Adayar', rm: 'Priya Patel', arm: 'Ayesha Khan', score: 2, total: 4, diff: -2 }
    ],
    overBudgetStores: [
      { id: 'HO030', name: 'T Nagar', rm: 'Suresh Iyer', arm: 'Ravi Teja', score: 6, total: 4, diff: '+2' },
      { id: 'HO031', name: 'Anna Nagar', rm: 'Priya Patel', arm: 'Rahul Sharma', score: 5, total: 4, diff: '+1' },
      { id: 'HO032', name: 'OMR', rm: 'Ramesh Kumar', arm: 'Rajesh Kannan', score: 7, total: 5, diff: '+2' }
    ]
  });

  fetchDashboardData() {
    // In production, this would make an HTTP call.
    // For now, our signals are already populated with the mock data.
  }
}
