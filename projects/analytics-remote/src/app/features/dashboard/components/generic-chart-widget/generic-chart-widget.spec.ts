import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericChartWidget } from './generic-chart-widget';

describe('GenericChartWidget', () => {
  let component: GenericChartWidget;
  let fixture: ComponentFixture<GenericChartWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenericChartWidget],
    }).compileComponents();

    fixture = TestBed.createComponent(GenericChartWidget);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
