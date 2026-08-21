import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Widget } from '../../models/dashboard.interfaces';
import { WidgetCardComponent } from '../widget-card/widget-card';

@Component({
  selector: 'app-layout-preview',
  standalone: true,
  imports: [CommonModule, WidgetCardComponent],
  templateUrl: './layout-preview.html'
})
export class LayoutPreviewComponent {
  @Input() canvasWidgets: Widget[] = [];
  @Input() canvasPadding = 24;
  @Input() canvasGap = 20;
  @Input() canvasBg = '#ffffff';
  @Input() selectedRole = 'HR Manager';

  @Output() close = new EventEmitter<void>();

  getGridSpan(widthClass: string): string {
    const colSpan = widthClass || 'col-span-1';
    if (colSpan === 'col-span-2') return 'grid-column: span 2 / span 2;';
    if (colSpan === 'col-span-3') return 'grid-column: span 3 / span 3;';
    if (colSpan === 'col-span-4') return 'grid-column: span 4 / span 4;';
    return 'grid-column: span 1 / span 1;';
  }
}
