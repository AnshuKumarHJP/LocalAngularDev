import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UiSelectComponent } from '@shared';
import { UiInputComponent } from '@shared';
import { UiCardComponent } from '@shared';

import { DUMMY_FILTER_OPTIONS } from '@shared';

@Component({
  selector: 'app-headcount-filters',
  standalone: true,
  imports: [CommonModule, FormsModule, UiSelectComponent, UiInputComponent, UiCardComponent],
  templateUrl: './headcount-filters.component.html',
  styleUrls: ['./headcount-filters.component.scss']
})
export class HeadcountFiltersComponent {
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
