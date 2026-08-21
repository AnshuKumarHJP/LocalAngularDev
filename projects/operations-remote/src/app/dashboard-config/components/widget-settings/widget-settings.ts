import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Widget } from '../../models/dashboard.interfaces';

@Component({
  selector: 'app-widget-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './widget-settings.html'
})
export class WidgetSettingsComponent implements OnChanges {
  @Input() selectedWidget: Widget | null = null;
  @Input() settingsTab: 'Content' | 'Style' | 'Data' | 'Advanced' = 'Content';
  @Input() settingsTabs: ('Content' | 'Style' | 'Data' | 'Advanced')[] = ['Content', 'Data', 'Style', 'Advanced'];
  
  @Input() availableIcons: any[] = [];
  @Input() dataSources: string[] = [];
  @Input() metricsList: string[] = [];
  @Input() widthOptions: any[] = [];

  @Input() canvasPadding = 24;
  @Input() canvasGap = 20;
  @Input() canvasBg = '#ffffff';

  @Output() settingsTabChange = new EventEmitter<'Content' | 'Style' | 'Data' | 'Advanced'>();
  @Output() removeWidget = new EventEmitter<string>();
  @Output() ungroupWidget = new EventEmitter<string>();
  @Output() closeSettings = new EventEmitter<void>();
  @Output() canvasPaddingChange = new EventEmitter<number>();
  @Output() canvasGapChange = new EventEmitter<number>();
  @Output() canvasBgChange = new EventEmitter<string>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedWidget'] && this.selectedWidget) {
      this.initializeWidgetDefaults();
    }
  }

  initializeWidgetDefaults() {
    if (!this.selectedWidget) return;
    
    // Style Defaults
    this.selectedWidget.themeStyle = this.selectedWidget.themeStyle || 'Light';
    this.selectedWidget.iconColor = this.selectedWidget.iconColor || '#6366F1';
    this.selectedWidget.iconBg = this.selectedWidget.iconBg || '#EEF2FF';
    this.selectedWidget.textColor = this.selectedWidget.textColor || '#111827';
    this.selectedWidget.trendColorPos = this.selectedWidget.trendColorPos || '#10B981';
    this.selectedWidget.trendColorNeg = this.selectedWidget.trendColorNeg || '#EF4444';
    this.selectedWidget.borderStyle = this.selectedWidget.borderStyle || 'solid';
    
    // Layout Defaults
    this.selectedWidget.layoutW = this.selectedWidget.layoutW || 3;
    this.selectedWidget.layoutH = this.selectedWidget.layoutH || 2;
    this.selectedWidget.layoutX = this.selectedWidget.layoutX || 0;
    this.selectedWidget.layoutY = this.selectedWidget.layoutY || 0;
    this.selectedWidget.layoutMinW = this.selectedWidget.layoutMinW || 2;
    this.selectedWidget.layoutMinH = this.selectedWidget.layoutMinH || 1;

    // Padding Defaults
    this.selectedWidget.paddingTop = this.selectedWidget.paddingTop ?? 16;
    this.selectedWidget.paddingRight = this.selectedWidget.paddingRight ?? 24;
    this.selectedWidget.paddingBottom = this.selectedWidget.paddingBottom ?? 24;
    this.selectedWidget.paddingLeft = this.selectedWidget.paddingLeft ?? 16;

    // Data Defaults
    this.selectedWidget.aggregation = this.selectedWidget.aggregation || 'Count';
    this.selectedWidget.timeRange = this.selectedWidget.timeRange || 'Last 6 Months';
    this.selectedWidget.refreshInterval = this.selectedWidget.refreshInterval || '30 Minutes';
    this.selectedWidget.filters = this.selectedWidget.filters || [
      { field: 'Department', value: '' },
      { field: 'AGE', value: '' },
      { field: 'Status', value: '' }
    ];
  }

  addFilter() {
    if (this.selectedWidget && this.selectedWidget.filters) {
      this.selectedWidget.filters.push({ field: 'New Filter', value: '' });
    }
  }

  removeFilter(index: number) {
    if (this.selectedWidget && this.selectedWidget.filters) {
      this.selectedWidget.filters.splice(index, 1);
    }
  }

  saveWidgetData() {
    console.log('Saved Widget Data Configuration', this.selectedWidget);
  }
}
