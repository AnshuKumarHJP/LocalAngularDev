import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UiSelectComponent } from '@shared';
import { UiInputComponent } from '@shared';
import { UiCardComponent } from '@shared';

import { DUMMY_FILTER_OPTIONS } from '@shared';

@Component({
  selector: 'app-emp-filters',
  standalone: true,
  imports: [CommonModule, FormsModule, UiSelectComponent, UiInputComponent, UiCardComponent],
  templateUrl: './emp-filters.component.html',
  styleUrls: ['./emp-filters.component.scss']
})
export class EmpFiltersComponent {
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
}
