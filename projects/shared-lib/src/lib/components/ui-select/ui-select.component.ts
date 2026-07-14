import { Component, Input, Output, EventEmitter, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface SelectOption {
  label: string;
  value: any;
}

@Component({
  selector: 'app-ui-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ui-select.component.html',
  styleUrls: ['./ui-select.component.scss']
})
export class UiSelectComponent {
  @Input() label: string = '';
  @Input() options: SelectOption[] = [];
  @Input() placeholder: string = 'Select...';
  @Input() value: any = '';
  @Output() valueChange = new EventEmitter<any>();

  isOpen = false;

  constructor(private eRef: ElementRef) {}

  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isOpen = false;
    }
  }

  toggleOpen() {
    this.isOpen = !this.isOpen;
  }

  selectOption(optValue: any) {
    this.value = optValue;
    this.valueChange.emit(this.value);
    this.isOpen = false;
  }

  getSelectedLabel(): string {
    if (!this.value) return this.placeholder;
    const opt = this.options.find(o => o.value === this.value);
    return opt ? opt.label : this.placeholder;
  }
}
