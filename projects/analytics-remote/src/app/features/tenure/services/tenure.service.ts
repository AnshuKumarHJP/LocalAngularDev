import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface TenureKpiData {
  active: number;
  avgTenure: number;
  medianTenure: number;
  underOneYearCount: number;
  underOneYearPct: number;
  overFiveYears: number;
}

export interface TenureRecord {
  code: string;
  name: string;
  email: string;
  entity: string;
  type: string;
  gender: string;
  location: string;
  manager: string;
  doj: string;
  tenureMo: number;
}

@Injectable({
  providedIn: 'root'
})
export class TenureService {
  getKpis(): Observable<TenureKpiData> {
    return of({
      active: 1509,
      avgTenure: 2.8,
      medianTenure: 1.5,
      underOneYearCount: 1463,
      underOneYearPct: 97,
      overFiveYears: 0
    });
  }

  getChartData(chartType: string): Observable<any[]> {
    const data = {
      'brackets': [
        { label: '3-5Y', value: 220, percentage: 15 },
        { label: '0-3M', value: 204, percentage: 14 },
        { label: '3-6M', value: 200, percentage: 13 },
        { label: '12-18M', value: 192, percentage: 13 },
        { label: '2-3Y', value: 154, percentage: 10 },
        { label: '6-12M', value: 147, percentage: 10 },
        { label: '18-24M', value: 133, percentage: 9 },
        { label: '7-10Y', value: 99, percentage: 7 },
        { label: '5-7Y', value: 54, percentage: 4 },
        { label: '10-15Y', value: 46, percentage: 3 },
        { label: 'Unknown', value: 29, percentage: 2 },
        { label: '15-20Y', value: 22, percentage: 1 }
      ],
      'entity': [
        { label: 'THOMAS ASSESSMEN...', value: 9 },
        { label: 'SORNAMMAL EDUCAT...', value: 6 },
        { label: 'CSCPL - Govt Skilling', value: 6 },
        { label: 'Vibrant Screen Private...', value: 4 },
        { label: 'Jombay', value: 4 },
        { label: 'CoursePlay', value: 4 },
        { label: 'MaFoi - Corporate', value: 3 },
        { label: 'PEOPLE METRICS PRIV...', value: 3 },
        { label: 'Business Partner', value: 3 },
        { label: 'HFactoR', value: 3 },
        { label: 'The Ma Foi Foundation', value: 2 },
        { label: 'Professional Staffing', value: 2 }
      ],
      'gender': [
        { label: 'Male', value: 3 },
        { label: 'Female', value: 2 }
      ],
      'type': [
        { label: 'Core', value: 3 },
        { label: 'Core-BP', value: 3 },
        { label: 'Consultant', value: 2 },
        { label: 'Intern-BP', value: 1 },
        { label: 'Intern', value: 1 },
        { label: 'Trainee', value: 0 },
        { label: 'NAPS', value: 0 },
        { label: 'Recruitment Partner', value: 0 }
      ]
    };
    return of(data[chartType as keyof typeof data] || []);
  }

  getRecords(): Observable<TenureRecord[]> {
    return of([
      { code: '10001', name: 'K.Kiran Kumar Shetty', email: 'kiran.shetty@hfactor.app', entity: 'HFactoR', type: 'Core', gender: 'MALE', location: 'Bangalore', manager: 'Santhosh Nair', doj: '05 Oct 2018', tenureMo: 7.772602739726027 },
      { code: '10002', name: 'Balaji Velayutham', email: 'balaji.v@hfactor.app', entity: 'HFactoR', type: 'Core', gender: 'MALE', location: 'Chennai', manager: 'Nelson Kulandaraj', doj: '08 Jun 2018', tenureMo: 8.098630136986301 },
      { code: '10003', name: 'Sandeep Kishan Jampana', email: 'sandeep.jampana@hfactor.app', entity: 'HFactoR', type: 'Core', gender: 'MALE', location: 'Bangalore', manager: 'Nelson Kulandaraj', doj: '09 Oct 2018', tenureMo: 7.761643835616439 },
      { code: '10005', name: 'Arul Mano', email: 'arul.mano@hfactor.app', entity: 'HFactoR', type: 'Core', gender: 'MALE', location: 'Chennai', manager: 'Bhagirathi', doj: '07 Jan 2019', tenureMo: 7.515068493150685 },
      { code: '10009', name: 'Savitha', email: 'savitha.p@hfactor.app', entity: 'HFactoR', type: 'Core', gender: 'FEMALE', location: 'Chennai', manager: 'Nelson Kulandaraj', doj: '18 Oct 2019', tenureMo: 6.736986301369863 },
      { code: '10012', name: 'Sudhansu Shekhar Mishra', email: 'sudhansu.mishra@hfactor.app', entity: 'HFactoR', type: 'Core', gender: 'MALE', location: 'Bangalore', manager: 'Balaji Velayutham', doj: '27 Jan 2020', tenureMo: 6.46027397260274 }
    ]);
  }
}
