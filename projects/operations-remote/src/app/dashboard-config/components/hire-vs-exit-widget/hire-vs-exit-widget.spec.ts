import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HireVsExitWidget } from './hire-vs-exit-widget';

describe('HireVsExitWidget', () => {
  let component: HireVsExitWidget;
  let fixture: ComponentFixture<HireVsExitWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HireVsExitWidget]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HireVsExitWidget);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
