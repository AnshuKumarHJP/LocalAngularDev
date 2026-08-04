import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidgetSettingsPanel } from './widget-settings-panel';

describe('WidgetSettingsPanel', () => {
  let component: WidgetSettingsPanel;
  let fixture: ComponentFixture<WidgetSettingsPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WidgetSettingsPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(WidgetSettingsPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
