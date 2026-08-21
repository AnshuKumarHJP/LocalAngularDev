import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DrawerModule } from 'primeng/drawer';
import { SelectModule } from 'primeng/select';
import { EmployeeStoreData, ManagerStoreData } from '../store-status-widget/store-status-widget';

@Component({
  selector: 'app-store-status-drawer',
  standalone: true,
  imports: [CommonModule, FormsModule, DrawerModule, SelectModule],
  templateUrl: './store-status-drawer.html',
  styleUrl: './store-status-drawer.scss'
})
export class StoreStatusDrawerComponent implements OnChanges {
  @Input() visible: boolean = false;
  
  @Output() visibleChange = new EventEmitter<boolean>();
  
  // Passed in when clicking a specific ABM row
  @Input() initialArm: string = 'Rajesh Kannan';

  @Input() employeeStoreData: EmployeeStoreData[] = [];
  @Input() managerStoreData: ManagerStoreData[] = [];

  activeDrawerTab: 'opened' | 'yetToOpen' = 'opened';
  selectedArm: string = '';
  appliedArm: string = '';
  
  armOptions: { label: string, value: string }[] = [];



  ngOnChanges(changes: SimpleChanges) {
    if (changes['employeeStoreData'] && this.employeeStoreData && this.employeeStoreData.length > 0) {
      // Map employeeStoreData to the dropdown options
      this.armOptions = this.employeeStoreData.map(emp => ({
        label: emp.name,
        value: emp.code
      }));
    }

    if (changes['initialArm'] && this.initialArm) {
      this.selectedArm = this.initialArm;
      this.appliedArm = this.initialArm;
    }

    // Default to the first option if nothing is selected or initialAbm was empty
    if (!this.selectedArm && this.armOptions.length > 0) {
      this.selectedArm = this.armOptions[0].value;
    }
    
    // Ensure the selected item actually exists in the options list if provided via initialAbm but missing from employeeStoreData
    if (this.selectedArm && this.armOptions.length > 0 && !this.armOptions.find(o => o.value === this.selectedArm)) {
       this.armOptions = [{ label: this.selectedArm, value: this.selectedArm }, ...this.armOptions];
    }
    
    // Set default applied filter if none exists
    if (this.selectedArm && !this.appliedArm) {
      this.appliedArm = this.selectedArm;
    }
  }

  applyFilter() {
    this.appliedArm = this.selectedArm;
  }

  onVisibleChange(show: boolean) {
    this.visibleChange.emit(show);
  }

  get filteredDrawerStores() {
    // 1. Filter the entire stores list by the currently applied ARM's code
    const storesForArm = this.managerStoreData.filter(s => s.armCode === this.appliedArm);
    
    // 2. Filter by tab status. If punchedIn > 0 it's opened. If 0 it's yetToOpen.
    return storesForArm.filter(s => {
      const isOpened = s.punchedIn > 0;
      if (this.activeDrawerTab === 'opened') return isOpened;
      return !isOpened; // yetToOpen
    });
  }

  get openedCount() {
    return this.managerStoreData.filter(s => s.armCode === this.appliedArm && s.punchedIn > 0).length;
  }

  get yetToOpenCount() {
    return this.managerStoreData.filter(s => s.armCode === this.appliedArm && s.punchedIn === 0).length;
  }
}
