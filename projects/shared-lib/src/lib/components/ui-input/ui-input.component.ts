import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomDatePickerComponent } from '../custom-datepicker/custom-datepicker';

@Component({
  selector: 'app-ui-input',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomDatePickerComponent],
  templateUrl: './ui-input.component.html',
  styleUrls: ['./ui-input.component.scss']
})
export class UiInputComponent {
  @Input() label: string = '';
  @Input() type: 'text' | 'date' | 'number' = 'text';
  @Input() placeholder: string = '';
  @Input() value: any = '';
  @Output() valueChange = new EventEmitter<any>();

  onValueChange(newValue: any) {
    this.value = newValue;
    this.valueChange.emit(this.value);
  }
}
