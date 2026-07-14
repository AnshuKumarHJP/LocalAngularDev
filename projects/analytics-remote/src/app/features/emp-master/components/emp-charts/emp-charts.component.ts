import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpMasterService } from '../../services/emp-master.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-emp-charts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './emp-charts.component.html',
  styleUrls: ['./emp-charts.component.scss']
})
export class EmpChartsComponent implements OnInit {
  chartsData: any = null;

  constructor(private empMasterService: EmpMasterService) {}

  ngOnInit() {
    forkJoin({
      entity: this.empMasterService.getChartData('entity'),
      location: this.empMasterService.getChartData('location'),
      zone: this.empMasterService.getChartData('zone'),
      level: this.empMasterService.getChartData('level'),
      age: this.empMasterService.getChartData('age'),
      momJoiners: this.empMasterService.getChartData('momJoiners'),
      momExits: this.empMasterService.getChartData('momExits')
    }).subscribe(data => {
      this.chartsData = data;
    });
  }
}
