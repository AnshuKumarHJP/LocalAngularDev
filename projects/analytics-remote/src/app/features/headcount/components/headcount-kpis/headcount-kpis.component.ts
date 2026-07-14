import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeadcountService, HeadcountKpiData } from '../../services/headcount.service';

@Component({
  selector: 'app-headcount-kpis',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './headcount-kpis.component.html',
  styleUrls: ['./headcount-kpis.component.scss']
})
export class HeadcountKpisComponent implements OnInit {
  kpiData: HeadcountKpiData | null = null;

  constructor(private headcountService: HeadcountService) {}

  ngOnInit() {
    this.headcountService.getKpis().subscribe(data => {
      this.kpiData = data;
    });
  }
}
