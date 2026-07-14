import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RetentionService, RetentionKpiData } from '../../services/retention.service';

@Component({
  selector: 'app-retention-kpis',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './retention-kpis.component.html',
  styleUrls: ['./retention-kpis.component.scss']
})
export class RetentionKpisComponent implements OnInit {
  kpiData: RetentionKpiData | null = null;

  constructor(private retentionService: RetentionService) {}

  ngOnInit() {
    this.retentionService.getKpis().subscribe(data => {
      this.kpiData = data;
    });
  }
}
