import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeatMapWidget } from './heat-map-widget';

describe('HeatMapWidget', () => {
  let component: HeatMapWidget;
  let fixture: ComponentFixture<HeatMapWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeatMapWidget],
    }).compileComponents();

    fixture = TestBed.createComponent(HeatMapWidget);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
