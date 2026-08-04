export enum WidgetType {
    KPI = "KPI",
    TABLE = "TABLE",
    PIE = "PIE",
    BAR = "BAR",
    LINE = "LINE",
    AREA = "AREA",
    DONUT = "DONUT",
    MAP = "MAP",
    CALENDAR = "CALENDAR",
    TIMELINE = "TIMELINE",
    HTML = "HTML",
    IMAGE = "IMAGE",
    VIDEO = "VIDEO",
    IFRAME = "IFRAME",
    BUTTON = "BUTTON",
    TEXT = "TEXT",
    FORM = "FORM",
    LIST = "LIST",
    PROGRESS = "PROGRESS",
    CUSTOM = "CUSTOM"
}

export interface WidgetPosition {
    x: number;
    y: number;
    w: number;
    h: number;
    zIndex: number;
}

export interface WidgetLayout {
    minWidth: number;
    minHeight: number;
    maxWidth: number;
    maxHeight: number;

    resizable: boolean;
    draggable: boolean;
    movable: boolean;
    snapToGrid: boolean;

    gridColumns: number;
}

export interface WidgetAppearance {
    background: string;
    textColor: string;
    iconColor: string;
    iconBackground: string;

    borderColor: string;
    borderWidth: number;
    borderRadius: number;

    shadow: string;
    opacity: number;

    fontFamily: string;
    titleSize: number;
    subtitleSize: number;
    valueSize: number;

    alignment: "left" | "center" | "right";

    padding: number;
    margin: number;
}

export interface WidgetFilter {
    field: string;
    operator: string;
    value: any;
}

export interface WidgetData {
    sourceId: string;
    endpoint?: string;
    method?: "GET" | "POST";

    query?: string;

    metric: string;
    aggregation?: "SUM" | "AVG" | "COUNT" | "MIN" | "MAX";

    filters: WidgetFilter[];

    refreshInterval: number;
    cacheMinutes: number;
}

export interface WidgetInteraction {
    clickable: boolean;
    drillDown: boolean;
    exportable: boolean;
    downloadable: boolean;
    fullscreen: boolean;
    refreshable: boolean;
    collapsible: boolean;
    removable: boolean;
    editable: boolean;
    duplicate: boolean;
}

export interface WidgetPermission {
    view: string[];
    edit: string[];
    delete: string[];
    export: string[];
}

export interface ResponsiveConfig {
    desktop: WidgetPosition;
    laptop: WidgetPosition;
    tablet: WidgetPosition;
    mobile: WidgetPosition;
}

export interface AnimationConfig {
    enabled: boolean;
    type: "fade" | "slide" | "zoom" | "flip";
    duration: number;
}

export interface DashboardWidget {
    id: string;
    type: WidgetType;
    name: string;
    title: string;
    description?: string;
    version: number;
    visible: boolean;
    locked: boolean;
    enabled: boolean;

    position: WidgetPosition;
    layout: WidgetLayout;
    appearance: WidgetAppearance;
    data: WidgetData;
    interaction: WidgetInteraction;
    permission: WidgetPermission;
    responsive: ResponsiveConfig;
    animation: AnimationConfig;

    children?: DashboardWidget[];
}

export interface DashboardTheme {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    cardBackground: string;
    borderColor: string;
    borderRadius: number;
    shadow: string;
    font: string;
}

export interface DashboardVariable {
    name: string;
    value: string;
    type: string;
}

export interface DashboardPermission {
    view: string[];
    edit: string[];
    delete: string[];
}

export interface DashboardLayout {
    columns: number;
    rowHeight: number;
    margins: [number, number];
    gap: number;
}

export interface Dashboard {
    id: string;
    name: string;
    description?: string;
    roleId: string;

    widgets: DashboardWidget[];

    theme: DashboardTheme;
    layout: DashboardLayout;
    permissions: DashboardPermission;
    variables: DashboardVariable[];

    createdBy: string;
    createdAt: string;
    updatedAt: string;

    version: number;
}

export interface WidgetDefinition {
    id: string;
    type: WidgetType;
    category: string;
    name: string;
    description: string;
    icon: string;
    thumbnail: string;
    tags: string[];
    defaultConfig: DashboardWidget;
}
