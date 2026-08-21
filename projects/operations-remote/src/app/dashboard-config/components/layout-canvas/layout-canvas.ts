import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Widget } from '../../models/dashboard.interfaces';
import { WidgetCardComponent } from '../widget-card/widget-card';

@Component({
  selector: 'app-layout-canvas',
  standalone: true,
  imports: [CommonModule, WidgetCardComponent],
  templateUrl: './layout-canvas.html'
})
export class LayoutCanvasComponent {
  @Input() canvasWidgets: Widget[] = [];
  @Input() selectedWidget: Widget | null = null;
  @Input() selectedWidgetIds = new Set<string>();
  @Input() viewMode: 'desktop' | 'tablet' | 'mobile' = 'desktop';
  @Input() showGrid = true;
  @Input() canvasPadding = 24;
  @Input() canvasGap = 20;
  @Input() canvasBg = '#ffffff';
  @Input() libraryWidgets: any[] = [];
  @Input() showLibrary = true;
  @Input() showSettings = true;
  @Input() isNested = false;
  @Input() containerId: string | null = null;

  @Output() selectWidget = new EventEmitter<{ widget: Widget, event?: Event }>();
  @Output() removeWidget = new EventEmitter<string>();
  @Output() dragStart = new EventEmitter<{ widgetId: string, containerId: string | null }>();
  @Output() drop = new EventEmitter<{ dropIndex: number, containerId: string | null }>();
  @Output() quickAddWidget = new EventEmitter<any>();
  @Output() toggleLibrary = new EventEmitter<void>();
  @Output() toggleSettings = new EventEmitter<void>();
  @Output() toggleGrid = new EventEmitter<void>();
  @Output() viewModeChange = new EventEmitter<'desktop' | 'tablet' | 'mobile'>();

  onDragOver(event: DragEvent) {
    event.preventDefault(); // Necessary to allow dropping
  }

  onCanvasDrop(event: DragEvent) {
    event.preventDefault();
    this.drop.emit({ dropIndex: this.canvasWidgets.length, containerId: this.containerId });
  }

  /** Compute CSS width string from widget sizing properties */
  getWidgetWidth(widget: Widget): string {
    if (this.viewMode === 'mobile') return '100%';

    // New unit-based sizing takes priority
    if (widget.widthUnit && widget.widthUnit !== 'auto' && widget.widthValue) {
      switch (widget.widthUnit) {
        case 'col': return (widget.widthValue / 12 * 100) + '%';
        case '%':   return widget.widthValue + '%';
        case 'px':  return widget.widthValue + 'px';
      }
    }

    // Fallback to old layoutW / widthPx / widthClass
    if (widget.layoutW) return (widget.layoutW / 12 * 100) + '%';
    if (widget.widthPx) return widget.widthPx + 'px';
    if (widget.widthClass === 'auto-fill') return 'auto';
    if (!widget.widthClass || widget.widthClass === 'col-span-1') return '25%';
    if (widget.widthClass === 'col-span-2') return '50%';
    if (widget.widthClass === 'col-span-3') return '75%';
    return '100%';
  }

  /** Compute CSS height string from widget sizing properties */
  getWidgetHeight(widget: Widget): string | null {
    // New unit-based sizing takes priority
    if (widget.heightUnit && widget.heightUnit !== 'auto' && widget.heightValue) {
      switch (widget.heightUnit) {
        case 'px': return widget.heightValue + 'px';
        case '%':  return widget.heightValue + '%';
      }
    }

    // Fallback to old layoutH
    if (widget.layoutH) return (widget.layoutH * 100) + 'px';
    
    return null; // auto
  }
}
