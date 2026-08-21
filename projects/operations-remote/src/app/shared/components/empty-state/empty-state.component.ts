import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `<div>No Data</div>`
})
export class EmptyStateComponent {
  @Input() message: string = 'No data available';
  @Input() icon: string = '';
}
