import { Injectable } from '@angular/core';
import { of } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class DashboardService {
  getAnalyticsAndInsights(...args: any[]) { 
    return of({ Result: JSON.stringify({ datasets: { rmList: [], analytics: { newHires: 15, exits: 3, transfers: 7 }, areaManagerWiseData: [], storeWiseData: [], stateWise: [] } }) }); 
  }
  getBudgetList(...args: any[]) { 
    return of({ Result: JSON.stringify([{ id: 1, budgetName: "Marketing", amount: 50000 }, { id: 2, budgetName: "Operations", amount: 75000 }]) }); 
  }
  getAttritionAnalysis(...args: any[]) { 
    return of({ Result: JSON.stringify([{ label: 'Jan', count: 5 }, { label: 'Feb', count: 8 }]) }); 
  }
  getTenureAnalysis(...args: any[]) { 
    return of({ Result: JSON.stringify([{ label: '< 1 Year', count: 20 }, { label: '1-3 Years', count: 45 }]) }); 
  }
  getAttendanceOverview(...args: any[]) { 
    return of({ Result: JSON.stringify({}) }); 
  }
  getAttendanceDrawerData(...args: any[]) { 
    return of({ Result: JSON.stringify([]) }); 
  }
  getPayoutOverview(...args: any[]) { 
    return of({ Result: JSON.stringify({ totalPayout: 250000, sixMonthLegends: ['Jan', 'Feb', 'Mar'], series: { "Basic": [50, 60, 70] }, currentMonth: { categories: [] } }) }); 
  }
  getPendingRequests(...args: any[]) { 
    return of({ Result: JSON.stringify([]) }); 
  }
  getStoreOpeningStatusReport(...args: any[]) { 
    return of({ Result: JSON.stringify({ datasets: { Overall: { TotalStores: 50, TotalOpenStores: 45, OpenStores: 40, OpenedWithDeviation: 5, OpenStoresWithoutStaff: 2, TotalStoresNotOpened: 5, StoreClosed: 3, StoresWithoutData: 2 }, rmList: [], armList: [], rmDataList: [], armDataList: [] } }) }); 
  }
  getStoreStatusDrawerData(...args: any[]) { 
    return of({ Result: JSON.stringify([]) }); 
  }
  getDashboardHeatMapData(...args: any[]) { 
    return of({ Result: JSON.stringify({ States: { "CA": 80, "TX": 65 }, Grid: [{ name: "Store A", value: 85 }, { name: "Store B", value: 92 }] }) }); 
  }
  getHiringAndExitCounts(...args: any[]) { 
    return of({ Result: JSON.stringify([{ HiringExitCounts: [15, 8, 12], Series: [{ name: 'Hired', data: [10, 5, 8] }, { name: 'Exited', data: [5, 3, 4] }] }]) }); 
  }
  getDashboardPayOutViewData(...args: any[]) { 
    return of({ Result: JSON.stringify({}) }); 
  }
  getPendingRequestsCounts(...args: any[]) { 
    return of({ Result: JSON.stringify({ myRequests: [ { label: 'Leave', value: 5, color: '#f87171' }, { label: 'Regularization', value: 2, color: '#fbbf24' } ], reporteesRequests: [ { label: 'Leave', value: 10, color: '#f87171' } ] }) }); 
  }
  getAttendanceAnalytics(...args: any[]) { 
    return of({ Result: JSON.stringify({ datasets: { Overall: { punchedIn: {value: 90, percentage: 90}, yetToPunch: {value: 10, percentage: 10}, onLeave: {value: 5, percentage: 5}, holiday: {value: 0, percentage: 0}, weekOff: {value: 0, percentage: 0} }, rmList: [], armList: [], rmDataList: [], armDataList: [] } }) }); 
  }
  getEmployeeRetentionData(...args: any[]) { 
    return of({ Result: '[{"Label":"1st Quarter","EmployeeCount":"100","Color":"#10B981"},{"Label":"2nd Quarter","EmployeeCount":"50","Color":"#F59E0B"}]' }); 
  }
  getGenderData(...args: any[]) { 
    return of({ Result: '{"total": 150, "genderData": [{"label": "Male", "value": 100, "bgcolor": "#3B82F6", "hoverColor": "#2563EB"}, {"label": "Female", "value": 50, "bgcolor": "#EC4899", "hoverColor": "#DB2777"}]}' }); 
  }
  getEmployeeAttendanceDetailedList(...args: any[]) { 
    return of({ Result: JSON.stringify([]) }); 
  }
  getBudgetStores(...args: any[]) { 
    return of({ Result: JSON.stringify([]) }); 
  }
}
