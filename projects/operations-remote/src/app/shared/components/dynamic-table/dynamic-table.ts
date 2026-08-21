import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-dynamic-table',
  standalone: true,
  template: `<table></table>`
})
export class DynamicTableComponent {
  @Input() config: any;
  @Input() data: any[] = [];
  @Input() columns: any[] = [];
  @Input() rows: number = 10;
  @Input() paginator: boolean = false;
  @Input() scrollable: boolean = false;
  @Input() scrollHeight: string = '';
  @Input() totalRecords: number = 0;
  @Input() loading: boolean = false;
  @Input() showCurrentPageReport: boolean = false;
  @Input() rowsPerPageOptions: any[] = [];
  @Input() showSearch: boolean = false;
  @Input() globalFilterFields: string[] = [];
  
  public dt = { filterGlobal: (value: any, mode: any) => {} };
  
  @Output() actionClick = new EventEmitter<any>();
  @Output() sortChange = new EventEmitter<any>();
}
