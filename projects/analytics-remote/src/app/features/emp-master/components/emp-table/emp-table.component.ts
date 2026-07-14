import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpMasterService, Employee } from '../../services/emp-master.service';

@Component({
  selector: 'app-emp-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './emp-table.component.html',
  styleUrls: ['./emp-table.component.scss']
})
export class EmpTableComponent implements OnInit {
  employees: Employee[] = [];

  constructor(private empMasterService: EmpMasterService) {}

  ngOnInit() {
    this.empMasterService.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }
}
