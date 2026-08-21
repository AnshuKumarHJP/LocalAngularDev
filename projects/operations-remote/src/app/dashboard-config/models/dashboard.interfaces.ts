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
  
  // Advanced Styling & Settings from Mockup
  iconColor?: string;
  iconBg?: string;
  textColor?: string;
  trendColorPos?: string;
  trendColorNeg?: string;
  themeStyle?: 'Light' | 'Dark';
  
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  
  radius?: string;
  shadow?: string;
  borderWidth?: string;
  borderColor?: string;
  borderStyle?: string;

  aggregation?: string;
  timeRange?: string;
  filters?: { field: string; value: string }[];
  refreshInterval?: string;

  layoutW?: number;
  layoutH?: number;
  layoutX?: number;
  layoutY?: number;
  layoutMinW?: number;
  layoutMinH?: number;

  // Flexible sizing
  widthUnit?: 'auto' | 'px' | '%' | 'col';   // col = grid columns (1-12)
  widthValue?: number;
  heightUnit?: 'auto' | 'px' | '%';
  heightValue?: number;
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
