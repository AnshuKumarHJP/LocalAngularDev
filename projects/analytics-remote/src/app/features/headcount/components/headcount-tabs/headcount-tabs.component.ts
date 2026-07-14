import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-headcount-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './headcount-tabs.component.html',
  styleUrls: ['./headcount-tabs.component.scss']
})
export class HeadcountTabsComponent {
  tabs = [
    'By Entity', 'By Dept', 'By Location', 'By Type',
    'Joining Trend', 'By Zone', 'By Level', 'By Age Group'
  ];
  activeTab = 'By Entity';
  
  @Output() tabChange = new EventEmitter<string>();

  selectTab(tab: string) {
    this.activeTab = tab;
    this.tabChange.emit(tab);
  }
}
