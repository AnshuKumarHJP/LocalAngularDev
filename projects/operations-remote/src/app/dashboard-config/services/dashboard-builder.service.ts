import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Dashboard, DashboardWidget } from '../models/dashboard-builder.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardBuilderService {
  private currentDashboardSubject = new BehaviorSubject<Dashboard | null>(null);
  public currentDashboard$ = this.currentDashboardSubject.asObservable();

  private selectedWidgetSubject = new BehaviorSubject<DashboardWidget | null>(null);
  public selectedWidget$ = this.selectedWidgetSubject.asObservable();

  private isEditModeSubject = new BehaviorSubject<boolean>(false);
  public isEditMode$ = this.isEditModeSubject.asObservable();

  constructor() {}

  /**
   * Load a dashboard configuration into the builder.
   */
  loadDashboard(dashboard: Dashboard): void {
    this.currentDashboardSubject.next(dashboard);
    // Clear selection on new load
    this.selectedWidgetSubject.next(null);
  }

  /**
   * Set the builder to edit mode (true) or preview mode (false).
   */
  setEditMode(isEdit: boolean): void {
    this.isEditModeSubject.next(isEdit);
    if (!isEdit) {
      this.selectedWidgetSubject.next(null);
    }
  }

  /**
   * Select a widget in the canvas to show its settings in the sidebar.
   */
  selectWidget(widget: DashboardWidget | null): void {
    if (this.isEditModeSubject.value) {
      this.selectedWidgetSubject.next(widget);
    }
  }

  /**
   * Add a new widget to the current dashboard.
   */
  addWidget(widget: DashboardWidget): void {
    const dashboard = this.currentDashboardSubject.value;
    if (dashboard) {
      const updatedDashboard = {
        ...dashboard,
        widgets: [...dashboard.widgets, widget],
        updatedAt: new Date().toISOString()
      };
      this.currentDashboardSubject.next(updatedDashboard);
    }
  }

  /**
   * Update the configuration of the currently selected widget.
   */
  updateSelectedWidget(updatedWidget: DashboardWidget): void {
    const dashboard = this.currentDashboardSubject.value;
    if (dashboard) {
      const updatedWidgets = dashboard.widgets.map(w => 
        w.id === updatedWidget.id ? updatedWidget : w
      );
      
      this.currentDashboardSubject.next({
        ...dashboard,
        widgets: updatedWidgets,
        updatedAt: new Date().toISOString()
      });
      
      this.selectedWidgetSubject.next(updatedWidget);
    }
  }

  /**
   * Remove a widget from the dashboard.
   */
  removeWidget(widgetId: string): void {
    const dashboard = this.currentDashboardSubject.value;
    if (dashboard) {
      const updatedWidgets = dashboard.widgets.filter(w => w.id !== widgetId);
      
      this.currentDashboardSubject.next({
        ...dashboard,
        widgets: updatedWidgets,
        updatedAt: new Date().toISOString()
      });
      
      if (this.selectedWidgetSubject.value?.id === widgetId) {
        this.selectedWidgetSubject.next(null);
      }
    }
  }

  /**
   * Get the current state as a JSON string (for saving/exporting).
   */
  exportDashboard(): string {
    return JSON.stringify(this.currentDashboardSubject.value, null, 2);
  }
}
