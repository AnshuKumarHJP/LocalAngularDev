import { Injectable, Type } from '@angular/core';
import { WidgetType, WidgetDefinition } from '../models/dashboard-builder.model';

@Injectable({
  providedIn: 'root'
})
export class WidgetRegistryService {
  private componentRegistry = new Map<WidgetType, Type<any>>();
  private definitionRegistry = new Map<WidgetType, WidgetDefinition>();

  constructor() {}

  /**
   * Register a widget component so it can be dynamically rendered.
   */
  registerWidgetComponent(type: WidgetType, component: Type<any>): void {
    this.componentRegistry.set(type, component);
  }

  /**
   * Register the metadata and default configuration for a widget.
   */
  registerWidgetDefinition(definition: WidgetDefinition): void {
    this.definitionRegistry.set(definition.type, definition);
  }

  /**
   * Get the Angular Component class for a given WidgetType.
   */
  getComponent(type: WidgetType): Type<any> | undefined {
    return this.componentRegistry.get(type);
  }

  /**
   * Get the definition metadata for a given WidgetType.
   */
  getDefinition(type: WidgetType): WidgetDefinition | undefined {
    return this.definitionRegistry.get(type);
  }

  /**
   * Get all registered widget definitions (useful for the builder sidebar).
   */
  getAllDefinitions(): WidgetDefinition[] {
    return Array.from(this.definitionRegistry.values());
  }
}
