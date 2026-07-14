import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Employee {
  code: string;
  name: string;
  email: string;
  gender: 'MALE' | 'FEMALE';
  entity: string;
  type: string;
  location: string;
  dept: string;
  designation: string;
}

export interface KpiData {
  activeHc: number;
  male: { count: number; percentage: number };
  female: { count: number; percentage: number };
  entities: number;
  zones: number;
  locations: number;
}

@Injectable({
  providedIn: 'root'
})
export class EmpMasterService {
  constructor() { }

  getKpis(): Observable<KpiData> {
    return of({
      activeHc: 1509,
      male: { count: 729, percentage: 48 },
      female: { count: 780, percentage: 52 },
      entities: 18,
      zones: 5,
      locations: 77
    });
  }

  getChartData(chartType: string): Observable<any[]> {
    const data = {
      'entity': [
        { label: 'Value Staffing', value: 446, percentage: 31 },
        { label: 'Vibrant Screen Private...', value: 336, percentage: 23 },
        { label: 'CIEL - Corporate', value: 120, percentage: 8 },
        { label: 'Jombay', value: 104, percentage: 7 },
        { label: 'Selection', value: 96, percentage: 7 }
      ],
      'location': [
        { label: 'Bangalore', value: 485, percentage: 35 },
        { label: 'Chennai', value: 287, percentage: 21 },
        { label: 'Mumbai', value: 192, percentage: 14 },
        { label: 'Pune', value: 150, percentage: 11 },
        { label: 'Delhi', value: 76, percentage: 5 }
      ],
      'zone': [
        { label: 'South', value: 862, percentage: 57 },
        { label: 'West', value: 424, percentage: 28 },
        { label: 'North', value: 101, percentage: 7 },
        { label: 'Unknown', value: 78, percentage: 5 }
      ],
      'level': [
        { label: 'Unknown', value: 1509, percentage: 100 }
      ],
      'age': [
        { label: '26-35', value: 651, percentage: 43 },
        { label: '18-25', value: 385, percentage: 26 },
        { label: '36-45', value: 318, percentage: 21 },
        { label: 'Unknown', value: 78, percentage: 5 },
        { label: '46+', value: 77, percentage: 5 }
      ],
      'momJoiners': [
        { label: 'Aug 24', value: 27 },
        { label: 'Sept 24', value: 35 },
        { label: 'Oct 24', value: 15 },
        { label: 'Nov 24', value: 14 },
        { label: 'Dec 24', value: 30 }
      ],
      'momExits': [
        { label: 'Aug 24', value: 5 },
        { label: 'Sept 24', value: 8 },
        { label: 'Oct 24', value: 3 },
        { label: 'Nov 24', value: 4 },
        { label: 'Dec 24', value: 6 }
      ]
    };
    return of(data[chartType as keyof typeof data] || []);
  }

  getEmployees(): Observable<Employee[]> {
    return of<Employee[]>([
      { code: '10001', name: 'K.Kiran Kumar Shetty', email: 'kiran.shetty@hfactor.app', gender: 'MALE', entity: 'HFactoR', type: 'Core', location: 'Bangalore', dept: 'Management', designation: 'Founder & CEO' },
      { code: '10002', name: 'Balaji Velayutham', email: 'balaji.v@hfactor.app', gender: 'MALE', entity: 'HFactoR', type: 'Core', location: 'Chennai', dept: 'Product Engineering', designation: 'Co-Founder & Chief...' }
    ]);
  }
}
