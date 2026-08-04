import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardDataFilters } from './dashboard-data-filters';

describe('DashboardDataFilters', () => {
  let component: DashboardDataFilters;
  let fixture: ComponentFixture<DashboardDataFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardDataFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardDataFilters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
