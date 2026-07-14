import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TenureService, TenureKpiData } from '../../services/tenure.service';

@Component({
  selector: 'app-tenure-kpis',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tenure-kpis.component.html',
  styleUrls: ['./tenure-kpis.component.scss']
})
export class TenureKpisComponent implements OnInit {
  kpiData: TenureKpiData | null = null;

  constructor(private tenureService: TenureService) {}

  ngOnInit() {
    this.tenureService.getKpis().subscribe(data => {
      this.kpiData = data;
    });
  }
}
