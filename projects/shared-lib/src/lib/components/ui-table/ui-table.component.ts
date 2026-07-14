import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiCardComponent } from '../ui-card/ui-card.component';

export interface TableColumn {
  key: string;
  label: string;
  type?: 'text' | 'badge-gender' | 'number' | 'percentage';
  class?: string;
}

@Component({
  selector: 'app-ui-table',
  standalone: true,
  imports: [CommonModule, UiCardComponent],
  templateUrl: './ui-table.component.html',
  styleUrls: ['./ui-table.component.scss']
})
export class UiTableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() noDataMessage: string = 'No records found.';
}
