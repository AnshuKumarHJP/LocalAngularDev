import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-overview-popup',
  standalone: true,
  template: `<div>Popup</div>`
})
export class OverviewPopupComponent {
  @Input() visible: boolean = false;
  @Input() selectedType: string = '';
  @Input() selectedDate: Date = new Date();
  @Output() close = new EventEmitter<void>();
  @Output() visibleChange = new EventEmitter<boolean>();
}
