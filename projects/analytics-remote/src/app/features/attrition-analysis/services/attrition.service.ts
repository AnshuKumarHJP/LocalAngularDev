import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface ExitRecord {
  code: string;
  name: string;
  email: string;
  gender: 'MALE' | 'FEMALE';
  entity: string;
  type: string;
  location: string;
  dept: string;
}

export interface AttritionKpiData {
  attritionRate: string;
  totalExits: number;
  activeHc: number;
  avgExitTenure: number;
  maleExits: number;
  femaleExits: number;
}

@Injectable({
  providedIn: 'root'
})
export class AttritionService {
  constructor() { }

  getKpis(): Observable<AttritionKpiData> {
    return of({
      attritionRate: '3.6%',
      totalExits: 55,
      activeHc: 1509,
      avgExitTenure: 1.5,
      maleExits: 23,
      femaleExits: 32
    });
  }

  getChartData(chartType: string): Observable<any[]> {
    const data = {
      'month': [
        { label: '2026-1', value: 55, percentage: 100 }
      ],
      'entity': [
        { label: 'Value Staffing', value: 19, percentage: 35 },
        { label: 'Vibrant Screen Private...', value: 15, percentage: 27 },
        { label: 'Professional Staffing', value: 5, percentage: 9 },
        { label: 'HFactoR', value: 3, percentage: 5 },
        { label: 'Selection', value: 3, percentage: 5 },
        { label: 'Jombay', value: 3, percentage: 5 },
        { label: 'Business Partner', value: 2, percentage: 4 },
        { label: 'CIEL - Corporate', value: 2, percentage: 4 },
        { label: 'MaFoi - HR Managed ...', value: 1, percentage: 2 },
        { label: 'CoursePlay', value: 1, percentage: 2 }
      ],
      'gender': [
        { label: 'Female', value: 32, percentage: 58 },
        { label: 'Male', value: 23, percentage: 42 }
      ],
      'tenure': [
        { label: '6-12M', value: 13, percentage: 24 },
        { label: '2-3Y', value: 10, percentage: 18 },
        { label: '0-3M', value: 9, percentage: 16 },
        { label: '12-18M', value: 7, percentage: 13 },
        { label: '3-6M', value: 6, percentage: 11 },
        { label: '3-5Y', value: 5, percentage: 9 },
        { label: '18-24M', value: 4, percentage: 7 },
        { label: '7-10Y', value: 1, percentage: 2 }
      ],
      'momAttrition': [
        { label: 'Aug 24', value: 61 },
        { label: 'Sept 24', value: 60 },
        { label: 'Oct 24', value: 52 },
        { label: 'Nov 24', value: 53 },
        { label: 'Dec 24', value: 62 },
        { label: 'Jan 25', value: 65 },
        { label: 'Feb 25', value: 60 },
        { label: 'Mar 25', value: 64 },
        { label: 'Apr 25', value: 61 },
        { label: 'May 25', value: 57 },
        { label: 'Jun 25', value: 56 },
        { label: 'Jul 25', value: 49 },
        { label: 'Aug 25', value: 67 },
        { label: 'Sept 25', value: 55 },
        { label: 'Oct 25', value: 47 },
        { label: 'Nov 25', value: 52 },
        { label: 'Dec 25', value: 78 },
        { label: 'Jan 26', value: 59 },
        { label: 'Feb 26', value: 68 },
        { label: 'Mar 26', value: 98 },
        { label: 'Apr 26', value: 83 },
        { label: 'May 26', value: 69 },
        { label: 'Jun 26', value: 66 },
        { label: 'Jul 26', value: 15 }
      ]
    };
    return of(data[chartType as keyof typeof data] || []);
  }

  getExitRecords(): Observable<ExitRecord[]> {
    return of<ExitRecord[]>([
      { code: '10064', name: 'Karthik B', email: 'karthik.b@hfactor.app', gender: 'MALE', entity: 'HFactoR', type: 'Core', location: 'Chennai', dept: 'Inside Sales' },
      { code: '10068', name: 'Pavani', email: 'pavani.k@hfactor.app', gender: 'FEMALE', entity: 'HFactoR', type: 'Core', location: 'Bangalore', dept: 'Inside Sales' }
    ]);
  }
}
