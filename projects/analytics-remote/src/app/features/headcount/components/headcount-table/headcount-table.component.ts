import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeadcountService, HeadcountDataPoint } from '../../services/headcount.service';

import { UiTableComponent, TableColumn } from '@shared';

@Component({
  selector: 'app-headcount-table',
  standalone: true,
  imports: [CommonModule, UiTableComponent],
  templateUrl: './headcount-table.component.html',
  styleUrls: ['./headcount-table.component.scss']
})
export class HeadcountTableComponent implements OnInit {
  records: HeadcountDataPoint[] = [];
  
  tableColumns: TableColumn[] = [
    { key: 'label', label: 'GROUP' },
    { key: 'value', label: 'COUNT', type: 'number' },
    { key: 'percentage', label: '% OF TOTAL', type: 'percentage' }
  ];

  constructor(private headcountService: HeadcountService) {}

  ngOnInit() {
    this.headcountService.getChartData('By Entity').subscribe(data => {
      this.records = data;
    });
  }
}
