import { Component, Input, Type } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Widget } from '../../models/dashboard.interfaces';
import { WIDGET_COMPONENT_REGISTRY } from '../../services/widget-registry';

@Component({
  selector: 'app-widget-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './widget-card.html'
})
export class WidgetCardComponent {
  @Input() widget!: Widget;

  get componentType(): Type<any> | null {
    return WIDGET_COMPONENT_REGISTRY[this.widget.type] || null;
  }

  get componentInputs(): Record<string, any> {
    const type = this.widget.type;
    
    // Most components share these permission inputs
    const authInputs = {
      FunctionId: 0,
      IsHrManager: true, // Mock value for layout designer preview
      IsManagerHead: true,
      IsManager: false,
      IsAreaManager: false,
      IsRegionalManager: false
    };

    if (type === 'kpi' || type === 'metric-card') {
      return {
        FunctionId: 0,
        label: this.widget.title || '',
        subLabel: this.widget.subtitle || '',
        icon: this.widget.icon || 'pi pi-chart-line',
        color: this.widget.bg || '#E0E7FF',
        iconColor: this.widget.color || '#4F46E5',
        value: this.widget.value || 0
      };
    } else if (type === 'feed' || type === 'pending-requests') {
      return { FunctionId: 0, label: this.widget.title || '', value: this.widget.value || 0, icon: this.widget.icon || 'pi pi-bell', items: [] };
    } else if (type === 'line' || type === 'pending-requests-chart') {
      return { FunctionId: 0, IsAreaManager: false };
    } else if (type === 'store-status' || type === 'area' || type === 'analytics' || type === 'bar' || type === 'attendance' || type === 'calendar') {
      return { FunctionId: 0, IsManager: false, IsAreaManager: false, IsRegionalManager: false, IsHrManager: true, IsManagerHead: true };
    } else if (type === 'donut' || type === 'gender-diversity') {
      return { FunctionId: 0, layout: 'vertical' };
    } else if (type === 'progress' || type === 'employee-retention') {
      return { FunctionId: 0, IsRegionalManager: false };
    } else {
      return { FunctionId: 0 };
    }
  }
}
