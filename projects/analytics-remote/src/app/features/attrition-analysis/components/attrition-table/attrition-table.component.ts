import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttritionService, ExitRecord } from '../../services/attrition.service';

import { UiTableComponent, TableColumn } from '@shared';

@Component({
  selector: 'app-attrition-table',
  standalone: true,
  imports: [CommonModule, UiTableComponent],
  templateUrl: './attrition-table.component.html',
  styleUrls: ['./attrition-table.component.scss']
})
export class AttritionTableComponent implements OnInit {
  records: ExitRecord[] = [];
  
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
    { key: 'exitDate', label: 'EXIT DATE', class: 'text-red font-bold' },
    { key: 'reason', label: 'REASON' }
  ];

  constructor(private attritionService: AttritionService) {}

  ngOnInit() {
    this.attritionService.getExitRecords().subscribe(data => {
      this.records = data;
    });
  }
}
