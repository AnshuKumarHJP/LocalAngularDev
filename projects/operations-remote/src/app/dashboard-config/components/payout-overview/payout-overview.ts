import { Component, OnInit, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { SkeletonModule } from 'primeng/skeleton';
import { FormsModule } from '@angular/forms';
import { SessionStorage } from '../../../core/services';
import { DashboardService } from '../../dashboard.service';



export interface PayoutCategory {
  id: 'salary' | 'adhoc' | 'reimbursement' | 'fnf';
  label: string;
  total: string;
  percentage: number;
  colorClass: string;
  activeBgClass: string;
  hoverBgClass: string;
  activeBorderColor: string;
  activeTextClass: string;
  barColorClass: string;
  items: Array<{
    name: string;
    value: string;
    percentage: number;
  }>;
}

export interface SixMonthLegend {
  label: string;
  value: string;
  percentage: number;
  bg: string;
}

export interface PayoutOverviewResponse {
  totalPayout: number;
  sixMonthLegends: SixMonthLegend[];
    series: Record<string, {month: string, value: number}[]>;
  currentMonth: {
    categories: PayoutCategory[];
  };
}

import { CustomDatePickerComponent } from '../custom-datepicker/custom-datepicker';

@Component({
  selector: 'app-payout-overview',
  standalone: true,
  imports: [CommonModule, ChartModule, FormsModule, CustomDatePickerComponent, SkeletonModule],
  templateUrl: './payout-overview.html',
  styleUrl: './payout-overview.scss'
})
export class PayoutOverviewComponent implements OnInit {
  @Input() FunctionId = 0;
  private sessionStorage = inject(SessionStorage);
  dashboardService = inject(DashboardService);
  isWidgetLoading = false;

  activeTab: 'last6Months' | 'monthly' = 'last6Months';
  activeCategory: 'salary' | 'adhoc' | 'reimbursement' | 'fnf' = 'salary';
  selectedMonth: Date = new Date(); // Default to current month

  sixMonthLegends: SixMonthLegend[] = [];

  categories: PayoutCategory[] = [];

  sixMonthLabels: string[] = [];

  sixMonthTrendData: Record<string, {month: string, value: number}[]> = {};
  
  totalPayout: number = 0;

  chartData: any;
  chartOptions: any;

  monthlyChartData: any;
  monthlyChartOptions: any;

  ngOnInit() {
    this.onMonthChange(this.selectedMonth);
  }

  // --- Getters ---

  get activeCategoryData(): PayoutCategory {
    return this.categories.find(c => c.id === this.activeCategory) || this.categories[0];
  }

  // --- UI Event Handlers ---

  setTab(tab: 'last6Months' | 'monthly') {
    this.activeTab = tab;
  }

  setCategory(categoryId: 'salary' | 'adhoc' | 'reimbursement' | 'fnf') {
    this.activeCategory = categoryId;
  }

  onMonthChange(newMonth: Date) {
    this.selectedMonth = newMonth;
    
    // Fetch live API data whenever the month changes (including on init)
    this.fetchpayoutData();
  }

  // --- API & Data Fetching ---

  fetchpayoutData() {
     this.isWidgetLoading = true;
     
     const pastmonth = this.selectedMonth.getMonth(); // Or whatever your backend expects
     const pastyear = 0
     
     this.dashboardService.getDashboardPayOutViewData(this.FunctionId, pastmonth, pastyear)
      .subscribe({
        next: (res: any) => {
           this.isWidgetLoading = false;
           if (res?.Result) {
             try {
                const parsedData = JSON.parse(res.Result);
                console.log("payout API Result:", parsedData);
                
                this.totalPayout = parsedData.totalPayout || 0;
                this.sixMonthLegends = parsedData.sixMonthLegends || [];
                this.sixMonthTrendData = parsedData.series || {};
                
                const firstSeriesKey = Object.keys(this.sixMonthTrendData)[0];
                this.sixMonthLabels = firstSeriesKey ? this.sixMonthTrendData[firstSeriesKey].map((item: any) => item.month) : [];
                
                this.categories = parsedData.currentMonth?.categories || [];
                
                this.initChart();
             } catch (e) {
                console.error("Error parsing payout data", e);
             }
           }
        },
        error: (err: any) => {
           this.isWidgetLoading = false;
           console.error("Error fetching payout data:", err);
        }
      });
  }

  // --- Initialization Helpers ---

  initChart() {
    const dynamicLineDatasets = this.sixMonthLegends.map(legend => {
      const match = legend.bg.match(/bg-\[(.*?)\]/);
      const color = match ? match[1] : '#cccccc';
      return {
        label: legend.label,
        data: this.sixMonthTrendData[legend.label] ? this.sixMonthTrendData[legend.label].map(item => item.value) : [],
        fill: false,
        borderColor: color,
        tension: 0.4,
        borderWidth: 2,
        pointBackgroundColor: color,
        pointHoverRadius: 6
      };
    });

    this.chartData = {
      labels: this.sixMonthLabels,
      datasets: dynamicLineDatasets
    };

    let maxLineValue = 0;
    Object.values(this.sixMonthTrendData).forEach(arr => {
      const maxInArr = Math.max(...arr.map(item => item.value));
      if (maxInArr > maxLineValue) maxLineValue = maxInArr;
    });
    const yAxisMax = Math.ceil(maxLineValue * 1.2);

    this.chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { mode: 'index', intersect: false }
      },
      scales: {
        x: { grid: { display: true, color: '#f3f4f6' }, ticks: { color: '#6b7280', font: { size: 11 } } },
        y: { 
          max: yAxisMax,
          beginAtZero: true,
          grid: { color: '#f3f4f6' }, 
          ticks: { color: '#6b7280', font: { size: 11 }, callback: (val: any) => val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") } 
        }
      }
    };

    const monthlyLabels = this.categories.map(c => c.label);
    const monthlyData = this.categories.map(c => parseInt(c.total.replace(/[^0-9]/g, ''), 10));
    const monthlyColors = this.categories.map(c => {
      const match = c.barColorClass.match(/bg-\[(.*?)\]/);
      return match ? match[1] : '#cccccc';
    });

    this.monthlyChartData = {
      labels: monthlyLabels,
      datasets: [
        {
          data: monthlyData,
          backgroundColor: monthlyColors,
          borderRadius: 8,
          barThickness: 32
        }
      ]
    };

    const maxMonthlyValue = Math.max(...(monthlyData.length ? monthlyData : [0]));
    const yAxisMaxMonthly = Math.ceil(maxMonthlyValue * 1.2);

    this.monthlyChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context: any) {
              return '₹ ' + context.raw.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            }
          }
        }
      },
      scales: {
        x: { 
          grid: { display: false }, 
          ticks: { color: '#6b7280', font: { size: 11 } } 
        },
        y: { 
          max: yAxisMaxMonthly,
          beginAtZero: true,
          grid: { color: '#f3f4f6', borderDash: [4, 4] },
          ticks: { color: '#6b7280', font: { size: 11 }, callback: (val: any) => val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") } 
        }
      }
    };
  }
}
