import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardConfigMain } from './dashboard-config-main';

describe('DashboardConfigMain', () => {
  let component: DashboardConfigMain;
  let fixture: ComponentFixture<DashboardConfigMain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardConfigMain],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardConfigMain);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
