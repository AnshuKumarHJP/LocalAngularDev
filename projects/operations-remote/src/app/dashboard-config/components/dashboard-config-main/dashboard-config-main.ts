import { Component, signal, effect, inject, EnvironmentInjector, ApplicationRef, ComponentRef, createComponent, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WidgetLibraryComponent } from '../widget-library/widget-library';
import { LayoutCanvasComponent } from '../layout-canvas/layout-canvas';
import { WidgetSettingsComponent } from '../widget-settings/widget-settings';

import { LayoutPreviewComponent } from '../layout-preview/layout-preview';
import { GlobalStoreService } from '@shared';

import { 
  Widget, 
  LibraryWidget, 
  Role, 
  DataSource, 
  Metric, 
  PermissionMatrix,
  DashboardLayout
} from '../../models/dashboard.interfaces';
import { DashboardConfigService } from '../../services/dashboard-config.service';
@Component({
  selector: 'app-dashboard-config-main',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    WidgetLibraryComponent,
    LayoutCanvasComponent,
    WidgetSettingsComponent
  ],
  templateUrl: './dashboard-config-main.html',
  styleUrl: './dashboard-config-main.scss',
})
export class DashboardConfigMainComponent {
  private injector = inject(EnvironmentInjector);
  private appRef = inject(ApplicationRef);
  private previewRef: ComponentRef<LayoutPreviewComponent> | null = null;
  private configService = inject(DashboardConfigService);
  globalStore = inject(GlobalStoreService);
  
  // Note: Tab navigation is now handled externally via the shell application.
  // Top Bar State
  roles: string[] = [];
  selectedRole = signal<string>('');

  // Canvas display controls
  viewMode = signal<'desktop' | 'tablet' | 'mobile'>('desktop');
  showGrid = signal<boolean>(true);
  showLibrary = signal<boolean>(true);
  showSettings = signal<boolean>(true);

  // Widget Library State
  libraryCategory = signal<string>('All');
  libraryCategories: string[] = ['All', 'Core HR', 'Analytics', 'Operations', 'Data', 'Structure'];

  libraryWidgets: LibraryWidget[] = [];


  // Canvas Layout State
  canvasWidgets = signal<Widget[]>([]);
  selectedWidget = signal<Widget | null>(null);
  selectedWidgetIds = signal<Set<string>>(new Set());

  // Widget settings panel configuration
  settingsTab = signal<'Content' | 'Style' | 'Data' | 'Advanced'>('Content');
  settingsTabs: ('Content' | 'Style' | 'Data' | 'Advanced')[] = ['Content', 'Data', 'Style', 'Advanced'];
  
  // Available Icons for custom settings selection
  availableIcons = [
    { name: 'Percentage', value: 'pi pi-percentage' },
    { name: 'Users', value: 'pi pi-users' },
    { name: 'Check Circle', value: 'pi pi-check-circle' },
    { name: 'Calendar', value: 'pi pi-calendar' },
    { name: 'File', value: 'pi pi-file' },
    { name: 'Chart Line', value: 'pi pi-chart-line' },
    { name: 'Chart Bar', value: 'pi pi-chart-bar' },
    { name: 'Chart Pie', value: 'pi pi-chart-pie' },
    { name: 'Gift', value: 'pi pi-gift' },
    { name: 'Settings', value: 'pi pi-cog' }
  ];

  // Available Data Sources
  dataSources: string[] = [];

  // Available Metrics based on selected datasource
  metricsList: string[] = [];

  // Grid column size options
  widthOptions = [
    { label: 'Auto Fill (Flex)', value: 'auto-fill' },
    { label: 'Small (1/4 Width)', value: 'col-span-1' },
    { label: 'Medium (1/2 Width)', value: 'col-span-2' },
    { label: 'Large (3/4 Width)', value: 'col-span-3' },
    { label: 'Full (100% Width)', value: 'col-span-4' }
  ];

  // Real Drag and Drop State
  draggedIndex: number | null = null;

  // Premium Toast Notification State
  showToast = signal<boolean>(false);

  // Live Preview State
  isPreviewMode = signal<boolean>(false);

  // Global Canvas Customizations
  canvasPadding = signal<number>(24);
  canvasGap = signal<number>(20);
  canvasBg = signal<string>('#ffffff');

  // Role Assignment Mock Data
  roleAssignments = signal<any[]>([]);

  // Permission Matrices Data
  permissions = signal<PermissionMatrix[]>([]);

  constructor() {
    // Automatically load default canvas whenever selectedRole changes
    effect(() => {
      const role = this.selectedRole();
      if (role) {
        this.loadDefaultLayoutForRole(role);
      }
    }, { allowSignalWrites: true });
    
    // Sync selectedRole with globalStore
    effect(() => {
      const userRole = this.globalStore.user()?.role;
      if (userRole && userRole !== this.selectedRole()) {
        this.selectedRole.set(userRole);
      }
    }, { allowSignalWrites: true });
  }

  ngOnInit() {
    this.configService.getRoles().subscribe((res: Role[]) => {
      this.roles = res.map((r: Role) => r.name);
      if (this.roles.length > 0 && !this.selectedRole()) {
        const userRole = this.globalStore.user()?.role;
        this.selectedRole.set(userRole || this.roles[0]);
      }
    });

    this.configService.getWidgetLibrary().subscribe((res: LibraryWidget[]) => {
      this.libraryWidgets = res;
    });

    this.configService.getDataSources().subscribe((res: DataSource[]) => {
      this.dataSources = res.map((d: DataSource) => d.name);
    });

    this.configService.getMetrics().subscribe((res: Metric[]) => {
      this.metricsList = res.map((m: Metric) => m.name);
    });

    this.configService.getPermissions().subscribe((res: PermissionMatrix[]) => {
      this.permissions.set(res);
    });
  }

  // Load layout configurations dynamically matching user mockup screenshots
  loadDefaultLayoutForRole(role: string) {
    this.configService.getLayoutForRole(role).subscribe((layout: DashboardLayout) => {
      this.canvasWidgets.set(layout.widgets);
      this.canvasPadding.set(layout.canvasSettings.padding);
      this.canvasGap.set(layout.canvasSettings.gap);
      this.canvasBg.set(layout.canvasSettings.bg);
      
      // Automatically select the first widget for editing
      if (layout.widgets.length > 0) {
        this.selectedWidget.set(layout.widgets[0]);
        this.selectedWidgetIds.set(new Set([layout.widgets[0].id]));
      } else {
        this.selectedWidget.set(null);
        this.selectedWidgetIds.set(new Set());
      }
    });
  }

  // Filter widget library items
  get filteredLibraryWidgets() {
    const cat = this.libraryCategory();
    if (cat === 'All') return this.libraryWidgets;
    return this.libraryWidgets.filter(w => w.category === cat);
  }

  // Helper to create a new Widget object from a LibraryWidget
  private createNewWidgetFromLibrary(libWidget: any): Widget {
    const newId = `${libWidget.type}_${Date.now()}`;
    return {
      id: newId,
      type: libWidget.type,
      title: `New ${libWidget.name}`,
      subtitle: 'Configurable widget',
      value: '0',
      change: 'No data comparison',
      icon: libWidget.icon,
      color: libWidget.color,
      bg: '#ffffff',
      widthClass: libWidget.type === 'kpi' ? 'col-span-1' : 'col-span-2',
      dataSource: this.dataSources[0],
      metric: this.metricsList[0],
      changeType: 'Percentage',
      comparisonPeriod: 'Last Month',
      isContainer: libWidget.isContainer,
      children: libWidget.children ? [] : undefined,
      radius: 'rounded-xl',
      shadow: 'shadow-sm',
      borderWidth: 'border-2',
      borderColor: '#e2e8f0' // slate-200
    };
  }

  // Handle widget click from library (Click to add to Canvas)
  addWidgetToCanvas(libWidget: any) {
    const newWidget = this.createNewWidgetFromLibrary(libWidget);
    this.canvasWidgets.update(current => [...current, newWidget]);
    this.selectedWidget.set(newWidget);
    this.selectedWidgetIds.set(new Set([newWidget.id]));
  }

  // Drag and Drop State
  draggedItemContext: { widgetId: string, containerId: string | null } | null = null;
  draggedLibraryWidget: any | null = null;

  onDragStart(eventData: { widgetId: string, containerId: string | null }) {
    this.draggedItemContext = eventData;
    this.draggedLibraryWidget = null;
  }

  onLibraryDragStart(libWidget: any) {
    this.draggedLibraryWidget = libWidget;
    this.draggedItemContext = null;
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  // Recursive search to find container list
  private findContainerList(widgets: Widget[], containerId: string | null): Widget[] | null {
    if (containerId === null) return widgets;
    for (const w of widgets) {
      if (w.id === containerId && w.isContainer) return w.children || null;
      if (w.isContainer && w.children) {
        const found = this.findContainerList(w.children, containerId);
        if (found) return found;
      }
    }
    return null;
  }

  // Deep clone tree to ensure Angular signal triggers change detection
  private cloneTree(widgets: Widget[]): Widget[] {
    return widgets.map(w => ({
      ...w,
      children: w.children ? this.cloneTree(w.children) : undefined
    }));
  }

  onDrop(eventData: { dropIndex: number, containerId: string | null }) {
    if (!this.draggedItemContext && !this.draggedLibraryWidget) return;
    
    // Handle dragging from library
    if (this.draggedLibraryWidget) {
      this.canvasWidgets.update(currentList => {
        const tree = this.cloneTree(currentList);
        const targetList = this.findContainerList(tree, eventData.containerId);
        if (!targetList) return tree;
        
        const newWidget = this.createNewWidgetFromLibrary(this.draggedLibraryWidget);
        targetList.splice(eventData.dropIndex, 0, newWidget);
        return tree;
      });
      this.draggedLibraryWidget = null;
      return;
    }

    // Handle dragging within canvas
    // Prevent dropping into itself
    if (this.draggedItemContext!.widgetId === eventData.containerId) {
      this.draggedItemContext = null;
      return;
    }

    this.canvasWidgets.update(currentList => {
      // 1. Create a deep working copy
      const tree = this.cloneTree(currentList);
      
      // 2. Locate source container and extract widget
      const sourceList = this.findContainerList(tree, this.draggedItemContext!.containerId);
      if (!sourceList) return tree; // source not found
      
      const sourceIndex = sourceList.findIndex(w => w.id === this.draggedItemContext!.widgetId);
      if (sourceIndex === -1) return tree;
      
      const draggedWidget = sourceList.splice(sourceIndex, 1)[0];
      
      // 3. Locate target container and insert widget
      const targetList = this.findContainerList(tree, eventData.containerId);
      if (!targetList) return tree; // target not found

      // Adjust drop index if dropping into same container after the removed item
      let finalIndex = eventData.dropIndex;
      if (this.draggedItemContext!.containerId === eventData.containerId && sourceIndex < finalIndex) {
        finalIndex--;
      }

      targetList.splice(finalIndex, 0, draggedWidget);
      
      return tree;
    });

    this.draggedItemContext = null;
  }

  // Select widget on canvas for editing in settings panel
  selectWidget(widget: Widget, event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    
    const mouseEvent = event as MouseEvent;
    
    // Shift key enables multi-selection
    if (mouseEvent && mouseEvent.shiftKey) {
       const currentSet = new Set(this.selectedWidgetIds());
       if (currentSet.has(widget.id)) {
          currentSet.delete(widget.id);
       } else {
          currentSet.add(widget.id);
       }
       this.selectedWidgetIds.set(currentSet);
       
       // Update the primary selectedWidget to the last one added
       if (currentSet.has(widget.id)) {
           this.selectedWidget.set(widget);
       }
    } else {
       // Single selection replaces the set
       const currentSet = new Set([widget.id]);
       this.selectedWidgetIds.set(currentSet);
       this.selectedWidget.set(widget);
    }
  }

  // Group selected widgets into a container
  groupSelectedWidgets() {
    const ids = Array.from(this.selectedWidgetIds());
    if (ids.length < 2) return;
    
    // 1. Gather the widgets and remove them from canvasWidgets
    const groupedWidgets: Widget[] = [];
    let firstIndex = -1;
    
    this.canvasWidgets.update(current => {
      const remaining = [...current];
      
      ids.forEach(id => {
          const index = remaining.findIndex(w => w.id === id);
          if (index !== -1) {
            if (firstIndex === -1 || index < firstIndex) firstIndex = index;
            groupedWidgets.push(remaining.splice(index, 1)[0]);
          }
      });
      
      // 2. Create the new Container widget
      const containerId = 'container_' + Date.now();
      const containerWidget: Widget = {
          id: containerId,
          type: 'container',
          title: 'Grouped Container',
          icon: 'pi pi-box',
          color: '#64748B',
          bg: '#F1F5F9',
          widthClass: 'col-span-4', // Full width by default
          isContainer: true,
          children: groupedWidgets,
          radius: 'rounded-xl',
          shadow: 'shadow-none',
          borderWidth: 'border-0',
          borderColor: 'transparent'
      };
      
      // 3. Insert container exactly where the first item was
      if (firstIndex !== -1) {
          remaining.splice(firstIndex, 0, containerWidget);
      } else {
          remaining.push(containerWidget);
      }
      
      return remaining;
    });
    
    // Clear selection
    this.selectedWidgetIds.set(new Set());
    this.selectedWidget.set(null);
  }

  // Remove widget from canvas
  removeWidget(widgetId: string, event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    
    this.canvasWidgets.update(current => {
      const tree = this.cloneTree(current);
      const parentListAndIndex = this.findWidgetAndParentList(tree, widgetId);
      if (parentListAndIndex) {
         parentListAndIndex.list.splice(parentListAndIndex.index, 1);
      }
      return tree;
    });
    
    // Clear selection if deleted widget was active
    if (this.selectedWidget()?.id === widgetId) {
      this.selectedWidgetIds.set(new Set());
      this.selectedWidget.set(null);
    }
  }

  // Ungroup container widget
  ungroupWidget(containerId: string) {
    this.canvasWidgets.update(current => {
      const tree = this.cloneTree(current);
      const parentListAndIndex = this.findWidgetAndParentList(tree, containerId);
      if (parentListAndIndex) {
        const { list, index, widget } = parentListAndIndex;
        if (widget.isContainer && widget.children) {
          list.splice(index, 1, ...widget.children);
        }
      }
      return tree;
    });
    
    this.selectedWidgetIds.set(new Set());
    this.selectedWidget.set(null);
  }

  private findWidgetAndParentList(widgets: Widget[], widgetId: string): { list: Widget[], index: number, widget: Widget } | null {
    const index = widgets.findIndex(w => w.id === widgetId);
    if (index !== -1) return { list: widgets, index, widget: widgets[index] };
    
    for (const w of widgets) {
      if (w.isContainer && w.children) {
        const found = this.findWidgetAndParentList(w.children, widgetId);
        if (found) return found;
      }
    }
    return null;
  }

  // Top Bar Actions
  resetLayout() {
    this.loadDefaultLayoutForRole(this.selectedRole());
  }

  saveLayout() {
    const layout: DashboardLayout = {
      id: 'l_' + Date.now(),
      roleId: this.selectedRole(),
      widgets: this.canvasWidgets(),
      canvasSettings: {
        padding: this.canvasPadding(),
        gap: this.canvasGap(),
        bg: this.canvasBg()
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.configService.saveLayout(this.selectedRole(), layout).subscribe(() => {
      // Show premium toast
      this.showToast.set(true);
      setTimeout(() => {
        this.showToast.set(false);
      }, 3000);
    });
  }

  togglePreview() {
    if (this.previewRef) {
      this.closePreview();
      return;
    }

    const container = document.createElement('div');
    container.id = 'live-preview-overlay-root';
    document.body.appendChild(container);

    const componentRef = createComponent(LayoutPreviewComponent, {
      environmentInjector: this.injector,
      hostElement: container
    });

    // Pass component inputs
    componentRef.instance.canvasWidgets = this.canvasWidgets();
    componentRef.instance.canvasPadding = this.canvasPadding();
    componentRef.instance.canvasGap = this.canvasGap();
    componentRef.instance.canvasBg = this.canvasBg();
    componentRef.instance.selectedRole = this.selectedRole();

    // Listen to exit preview events
    componentRef.instance.close.subscribe(() => {
      this.closePreview();
    });

    this.appRef.attachView(componentRef.hostView);
    this.previewRef = componentRef;
  }

  closePreview() {
    if (this.previewRef) {
      this.appRef.detachView(this.previewRef.hostView);
      this.previewRef.destroy();
      this.previewRef = null;
    }
    const root = document.getElementById('live-preview-overlay-root');
    if (root) {
      document.body.removeChild(root);
    }
  }
}
