import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UiSelectComponent } from '@shared';
import { UiInputComponent } from '@shared';
import { UiCardComponent } from '@shared';

import { DUMMY_FILTER_OPTIONS } from '@shared';

@Component({
  selector: 'app-attrition-filters',
  standalone: true,
  imports: [CommonModule, FormsModule, UiSelectComponent, UiInputComponent, UiCardComponent],
  templateUrl: './attrition-filters.component.html',
  styleUrls: ['./attrition-filters.component.scss']
})
export class AttritionFiltersComponent {
  filterOptions = DUMMY_FILTER_OPTIONS;

  filters = {
    entity: '',
    gender: '',
    type: '',
    location: '',
    zone: '',
    level: '',
    department: '',
    manager: '',
    dojFrom: '',
    dojTo: ''
  };

  activeTab = 'Monthly';
  selectedMonth = 'July';
  selectedYear = '2026';

  resetFilters() {
    this.filters = {
      entity: '',
      gender: '',
      type: '',
      location: '',
      zone: '',
      level: '',
      department: '',
      manager: '',
      dojFrom: '',
      dojTo: ''
    };
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }
}
