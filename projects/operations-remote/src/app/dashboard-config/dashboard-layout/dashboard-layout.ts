import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GridsterConfig, GridsterItemConfig, Gridster, GridsterItem, GridType, DisplayGrid, CompactType } from 'angular-gridster2';
import { DashboardBuilderService } from '../services/dashboard-builder.service';
import { WidgetRegistryService } from '../services/widget-registry.service';
import { DashboardWidget, WidgetType } from '../models/dashboard-builder.model';
import { WidgetSettingsPanelComponent } from '../components/widget-settings-panel/widget-settings-panel';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, FormsModule, Gridster, GridsterItem, WidgetSettingsPanelComponent],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.scss',
})
export class DashboardLayoutComponent implements OnInit {
  options: GridsterConfig = {};
  dashboard: Array<GridsterItemConfig> = [];

  constructor(
    private builderService: DashboardBuilderService,
    private widgetRegistry: WidgetRegistryService
  ) {}

  ngOnInit() {
    this.options = {
      gridType: GridType.Fit,
      compactType: CompactType.None,
      margin: 16,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 640,
      minCols: 1,
      maxCols: 12,
      minRows: 1,
      maxRows: 100,
      maxItemCols: 12,
      minItemCols: 1,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 2500,
      minItemArea: 1,
      defaultItemCols: 3,
      defaultItemRows: 3,
      fixedColWidth: 105,
      fixedRowHeight: 105,
      keepFixedHeightInMobile: false,
      keepFixedWidthInMobile: false,
      scrollSensitivity: 10,
      scrollSpeed: 20,
      enableEmptyCellClick: false,
      enableEmptyCellContextMenu: false,
      enableEmptyCellDrop: true,
      enableEmptyCellDrag: false,
      emptyCellDropCallback: this.emptyCellClick.bind(this),
      emptyCellDragMaxCols: 12,
      emptyCellDragMaxRows: 100,
      itemChangeCallback: DashboardLayoutComponent.itemChange,
      itemResizeCallback: DashboardLayoutComponent.itemResize,
      itemInitCallback: DashboardLayoutComponent.itemInit,
      itemRemovedCallback: DashboardLayoutComponent.itemRemoved,
      itemValidateCallback: DashboardLayoutComponent.itemValidate,
      draggable: {
        enabled: true,
      },
      resizable: {
        enabled: true,
      },
      swap: false,
      pushItems: true,
      disablePushOnDrag: false,
      disablePushOnResize: false,
      pushDirections: { north: true, east: true, south: true, west: true },
      pushResizeItems: false,
      displayGrid: DisplayGrid.Always,
      disableWindowResize: false,
      disableWarnings: false,
      scrollToNewItems: false
    };

    // Initialize with mockup widgets
    this.dashboard = [
      { cols: 3, rows: 2, y: 0, x: 0, type: WidgetType.KPI, title: 'Total Employees', value: '1,248', trend: '+12.5%', trendText: 'vs last month', icon: 'pi pi-users', color: 'indigo' },
      { cols: 3, rows: 2, y: 0, x: 3, type: WidgetType.KPI, title: 'Present Today', value: '1,156', trend: '+4.5%', trendText: 'vs yesterday', icon: 'pi pi-check-circle', color: 'emerald' },
      { cols: 3, rows: 2, y: 0, x: 6, type: WidgetType.KPI, title: 'On Leave', value: '92', trend: '-2.5%', trendText: 'vs yesterday', icon: 'pi pi-calendar-times', color: 'red' },
      { cols: 3, rows: 2, y: 0, x: 9, type: WidgetType.KPI, title: 'Open Requests', value: '27', trend: '+10.1%', trendText: 'vs yesterday', icon: 'pi pi-bell', color: 'orange' },
      { cols: 6, rows: 4, y: 2, x: 0, type: WidgetType.AREA, title: 'Employee Trend', subtitle: 'Total headcount & growth' },
      { cols: 6, rows: 4, y: 2, x: 6, type: WidgetType.DONUT, title: 'Department Distribution', subtitle: 'Headcount by division' },
      { cols: 4, rows: 4, y: 6, x: 0, type: WidgetType.LIST, title: 'Recent Joiners', subtitle: 'Last 30 days' },
      { cols: 4, rows: 4, y: 6, x: 4, type: WidgetType.PROGRESS, title: 'Leave Summary', value: '71%' },
      { cols: 4, rows: 4, y: 6, x: 8, type: WidgetType.TIMELINE, title: 'Upcoming Birthdays', subtitle: 'Celebrate together' }
    ];
  }

  static itemChange(item: GridsterItemConfig, itemComponent: GridsterItem) {
    console.info('itemChanged', item, itemComponent);
  }

  static itemResize(item: GridsterItemConfig, itemComponent: GridsterItem) {
    console.info('itemResized', item, itemComponent);
  }

  static itemInit(item: GridsterItemConfig, itemComponent: GridsterItem) {
    console.info('itemInitialized', item, itemComponent);
  }

  static itemRemoved(item: GridsterItemConfig, itemComponent: GridsterItem) {
    console.info('itemRemoved', item, itemComponent);
  }

  static itemValidate(item: GridsterItemConfig) {
    return item.cols > 0 && item.rows > 0;
  }

  emptyCellClick(event: MouseEvent | DragEvent, item: GridsterItemConfig) {
    console.info('empty cell drop', event, item);
    const widgetTypeStr = (event as any).dataTransfer?.getData('widgetType');
    if (widgetTypeStr) {
      const widgetType = widgetTypeStr as WidgetType;
      this.dashboard.push({
        ...item,
        cols: 3,
        rows: 2,
        type: widgetType,
        title: 'New Widget'
      });
    }
  }

  dragStart(event: DragEvent, type: string) {
    if (event.dataTransfer) {
      event.dataTransfer.setData('widgetType', type);
      event.dataTransfer.dropEffect = 'copy';
    }
  }

  selectedItem: GridsterItemConfig | null = null;

  selectItem(item: GridsterItemConfig) {
    this.selectedItem = item;
  }

  changedOptions() {
    if (this.options['api'] && this.options['api'].optionsChanged) {
      this.options['api'].optionsChanged();
    }
  }

  removeItem($event: MouseEvent | TouchEvent, item: GridsterItemConfig) {
    $event.preventDefault();
    $event.stopPropagation();
    this.dashboard.splice(this.dashboard.indexOf(item), 1);
    if (this.selectedItem === item) {
      this.selectedItem = null;
    }
  }

  addItem() {
    this.dashboard.push({ cols: 3, rows: 2, x: 0, y: 0 });
  }
}
