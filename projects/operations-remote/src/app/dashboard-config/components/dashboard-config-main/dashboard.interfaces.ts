export interface Widget {
  id: string;
  type: string;
  title: string;
  subtitle?: string;
  value?: string;
  change?: string;
  icon: string;
  color: string;
  bg: string;
  widthClass: string;
  widthPx?: number;
  dataSource?: string;
  metric?: string;
  changeType?: string;
  comparisonPeriod?: string;
  isContainer?: boolean;
  children?: Widget[];
  
  // Advanced Styling
  radius?: string;
  shadow?: string;
  borderWidth?: string;
  borderColor?: string;
}

export interface LibraryWidget {
  id: string;
  type: string;
  name: string;
  icon: string;
  color: string;
  bg: string;
  category: string;
  isContainer?: boolean;
  children?: any[];
}

export interface CanvasSettings {
  padding: number;
  gap: number;
  bg: string;
}

export interface DashboardLayout {
  id: string;
  roleId: string;
  widgets: Widget[];
  canvasSettings: CanvasSettings;
  createdAt: string;
  updatedAt: string;
}

export interface Role {
  id: string;
  name: string;
  activeUsersCount: number;
}

export interface DataSource {
  id: string;
  name: string;
  endpoint?: string;
}

export interface Metric {
  id: string;
  name: string;
  dataSourceId: string;
}

export interface PermissionMatrix {
  widgetType: string;
  widgetName: string;
  permissions: { [roleId: string]: boolean };
}
