import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BudgetListWidget } from './budget-list-widget';

describe('BudgetListWidget', () => {
  let component: BudgetListWidget;
  let fixture: ComponentFixture<BudgetListWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BudgetListWidget],
    }).compileComponents();

    fixture = TestBed.createComponent(BudgetListWidget);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
