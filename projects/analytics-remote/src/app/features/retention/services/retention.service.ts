import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface RetentionKpiData {
  activeHeadcount: number;
  attritionRate: string;
  newJoinersYtd: number;
  avgTenure: string;
  femalePercentage: string;
  locations: number;
}

@Injectable({
  providedIn: 'root'
})
export class RetentionService {
  constructor() { }

  getKpis(): Observable<RetentionKpiData> {
    return of({
      activeHeadcount: 1509,
      attritionRate: '12.5%',
      newJoinersYtd: 213,
      avgTenure: '2.8 mo',
      femalePercentage: '53%',
      locations: 77
    });
  }

  getChartData(chartType: string): Observable<any[]> {
    const data = {
      'activeHeadcountByEntity': [
        { label: 'Value Staffing', value: 446, percentage: 31 },
        { label: 'Vibrant Screen Private...', value: 336, percentage: 23 },
        { label: 'CIEL - Corporate', value: 120, percentage: 8 },
        { label: 'Jombay', value: 104, percentage: 7 },
        { label: 'Selection', value: 96, percentage: 7 },
        { label: 'Business Partner', value: 76, percentage: 5 }
      ],
      'hiringTrend': [
        { label: 'Aug 24', value: 41 }, { label: 'Sep 24', value: 50 },
        { label: 'Oct 24', value: 42 }, { label: 'Nov 24', value: 53 },
        { label: 'Dec 24', value: 62 }, { label: 'Jan 25', value: 85 },
        { label: 'Feb 25', value: 60 }, { label: 'Mar 25', value: 94 },
        { label: 'Apr 25', value: 81 }, { label: 'May 25', value: 57 },
        { label: 'Jun 25', value: 56 }, { label: 'Jul 25', value: 15 }
      ],
      'genderDistribution': [
        { label: 'Female', value: 780, percentage: 53 },
        { label: 'Male', value: 729, percentage: 47 }
      ],
      'employeeType': [
        { label: 'Core', value: 1064, percentage: 72 },
        { label: 'Consultant', value: 156, percentage: 11 },
        { label: 'Intern', value: 124, percentage: 8 },
        { label: 'Apprentice', value: 66, percentage: 4 }
      ],
      'annualCtcBands': [
        { label: '> 15L', value: 681, percentage: 46 },
        { label: '0-3L', value: 261, percentage: 17 },
        { label: '3-6L', value: 212, percentage: 14 },
        { label: '10-15L', value: 161, percentage: 11 },
        { label: '6-10L', value: 151, percentage: 10 }
      ],
      'tenureDistribution': [
        { label: '1-3Y', value: 820, percentage: 55 },
        { label: '3-5Y', value: 260, percentage: 17 },
        { label: '0-12M', value: 160, percentage: 11 },
        { label: '5-10Y', value: 100, percentage: 7 }
      ],
      'subEntityBreakdown': [
        { label: 'CIEL Information Tech...', value: 110, percentage: 70 },
        { label: 'CIEL HR Services Pvt...', value: 30, percentage: 20 },
        { label: 'CIEL HR', value: 10, percentage: 10 }
      ],
      'topDepartments': [
        { label: 'Value Staffing', value: 446, percentage: 31 },
        { label: 'Interview', value: 180, percentage: 12 },
        { label: 'Corporate', value: 120, percentage: 8 }
      ],
      'topLocations': [
        { label: 'Bangalore', value: 485, percentage: 35 },
        { label: 'Chennai', value: 267, percentage: 27 },
        { label: 'Mumbai', value: 182, percentage: 14 }
      ],
      'exitsByMonth': [
        { label: 'Aug 24', value: 27 }, { label: 'Sep 24', value: 35 },
        { label: 'Oct 24', value: 15 }, { label: 'Nov 24', value: 14 }
      ],
      'joinersByQuarter': [
        { label: 'FY2025 Q1', value: 254, percentage: 24 },
        { label: 'FY2025 Q2', value: 180, percentage: 18 },
        { label: 'FY2025 Q3', value: 160, percentage: 16 }
      ]
    };
    return of(data[chartType as keyof typeof data] || []);
  }
}
