import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface HeadcountKpiData {
  active: number;
  entities: number;
  locations: number;
  departments: number;
  types: number;
}

export interface HeadcountDataPoint {
  label: string;
  value: number;
  percentage: number;
}

@Injectable({
  providedIn: 'root'
})
export class HeadcountService {
  getKpis(): Observable<HeadcountKpiData> {
    return of({
      active: 1509,
      entities: 18,
      locations: 77,
      departments: 141,
      types: 8
    });
  }

  getChartData(tab: string): Observable<HeadcountDataPoint[]> {
    // We mock the 'By Entity' data from the screenshot
    return of([
      { label: 'Value Staffing', value: 446, percentage: 31 },
      { label: 'Vibrant Screen Private Limited', value: 336, percentage: 22 },
      { label: 'CIEL - Corporate', value: 120, percentage: 8 },
      { label: 'Jombay', value: 104, percentage: 7 },
      { label: 'Selection', value: 96, percentage: 6 },
      { label: 'Business Partner', value: 75, percentage: 5 },
      { label: 'Professional Staffing', value: 63, percentage: 4 },
      { label: 'HFactoR', value: 55, percentage: 4 },
      { label: 'MaFoi - HR Managed Services', value: 50, percentage: 3 },
      { label: 'CoursePlay', value: 37, percentage: 2 },
      { label: 'THOMAS ASSESSMENTS PRIVATE LIMITED', value: 37, percentage: 2 },
      { label: 'MaFoi - HR Advisory', value: 22, percentage: 1 }
    ]);
  }
}
