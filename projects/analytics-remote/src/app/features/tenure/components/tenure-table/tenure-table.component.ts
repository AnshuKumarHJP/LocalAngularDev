import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TenureService, TenureRecord } from '../../services/tenure.service';

import { UiTableComponent, TableColumn } from '@shared';

@Component({
  selector: 'app-tenure-table',
  standalone: true,
  imports: [CommonModule, UiTableComponent],
  templateUrl: './tenure-table.component.html',
  styleUrls: ['./tenure-table.component.scss']
})
export class TenureTableComponent implements OnInit {
  records: TenureRecord[] = [];
  
  tableColumns: TableColumn[] = [
    { key: 'code', label: 'CODE', class: 'font-bold' },
    { key: 'name', label: 'NAME' },
    { key: 'email', label: 'EMAIL', class: 'text-gray' },
    { key: 'entity', label: 'ENTITY' },
    { key: 'type', label: 'TYPE' },
    { key: 'gender', label: 'GENDER', type: 'badge-gender' },
    { key: 'location', label: 'LOCATION' },
    { key: 'manager', label: 'MANAGER' },
    { key: 'doj', label: 'DOJ' },
    { key: 'tenureMo', label: 'TENURE (MO)', class: 'font-bold' }
  ];

  constructor(private tenureService: TenureService) {}

  ngOnInit() {
    this.tenureService.getRecords().subscribe(data => {
      this.records = data;
    });
  }
}
