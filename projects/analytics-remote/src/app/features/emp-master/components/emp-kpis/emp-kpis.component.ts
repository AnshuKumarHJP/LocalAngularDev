import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpMasterService, KpiData } from '../../services/emp-master.service';

@Component({
  selector: 'app-emp-kpis',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './emp-kpis.component.html',
  styleUrls: ['./emp-kpis.component.scss']
})
export class EmpKpisComponent implements OnInit {
  kpiData: KpiData | null = null;

  constructor(private empMasterService: EmpMasterService) {}

  ngOnInit() {
    this.empMasterService.getKpis().subscribe(data => {
      this.kpiData = data;
    });
  }
}
