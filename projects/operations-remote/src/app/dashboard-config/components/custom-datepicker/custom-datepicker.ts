import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatePicker } from 'primeng/datepicker';

@Component({
  selector: 'app-custom-datepicker',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePicker],
  templateUrl: './custom-datepicker.html',
  styleUrl: './custom-datepicker.scss'
})
export class CustomDatePickerComponent {
  @Input() FunctionId = 0;
  @Input() dateValue: Date | null = null;
  @Output() dateValueChange = new EventEmitter<Date>();
  @Input() placeholder: string = 'Select Date';

  @Input() view: 'date' | 'month' | 'year' = 'date';
  @Input() dateFormat: string = 'dd M yy';
  @Input() labelClass: string = 'text-xs text-gray-500 font-medium';
  @Input() iconClass: string = 'text-xs text-gray-500';
  @Input() displayFormat: string = 'dd MMM yyyy';

  onDateChange(newDate: Date) {
    this.dateValue = newDate;
    this.dateValueChange.emit(newDate);
  }

  onClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT') {
      return;
    }
    const container = event.currentTarget as HTMLElement;
    const input = container.querySelector('input');
    if (input) {
      input.click();
      input.focus();
    }
  }
}
