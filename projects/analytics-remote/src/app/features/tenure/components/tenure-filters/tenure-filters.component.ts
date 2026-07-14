import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UiSelectComponent } from '@shared';
import { UiInputComponent } from '@shared';
import { UiCardComponent } from '@shared';

import { DUMMY_FILTER_OPTIONS } from '@shared';

@Component({
  selector: 'app-tenure-filters',
  standalone: true,
  imports: [CommonModule, FormsModule, UiSelectComponent, UiInputComponent, UiCardComponent],
  templateUrl: './tenure-filters.component.html',
  styleUrls: ['./tenure-filters.component.scss']
})
export class TenureFiltersComponent {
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
