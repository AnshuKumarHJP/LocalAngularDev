import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import INDIA_MAP_DATA from './india-map-data';

@Component({
  selector: 'app-heat-map-widget',
  standalone: true,
  imports: [CommonModule, SelectModule, DatePickerModule, FormsModule],
  templateUrl: './heat-map-widget.html',
  styleUrl: './heat-map-widget.scss'
})
export class HeatMapWidgetComponent {
  isExpanded = false;
  indiaMap = INDIA_MAP_DATA;
  
  metrics = [
    { label: 'New Hiring', value: 'newHiring' },
    { label: 'Exits', value: 'exits' }
  ];
  selectedMetric = 'newHiring';
  
  // Replaced static months with a dynamic Date object for the custom calendar picker
  selectedMonth: Date = new Date(2026, 5); // June 2026
  
  // Custom mock data mapping exact SVG State IDs to the design colors
  dataMap: Record<string, Record<string, string>> = {
    newHiring: {
      'MH': '#276d57', // Dark green (Highest)
      'KA': '#7ccea0', // Medium green
      'GJ': '#a4e2c1', // Light green
      'PB': '#ceeedb', // Pale mint
      'HR': '#ceeedb', // Pale mint
      'DL': '#ceeedb', // Pale mint
      'WB': '#e6f4ea', // Lightest mint
      'TN': '#e6f4ea', // Lightest mint
      'JK': '#e6f4ea', // Lightest mint
    },
    exits: {
      'MH': '#7ccea0', // Shift colors around
      'KA': '#276d57', // Karnataka becomes dark
      'TN': '#a4e2c1',
      'GJ': '#e6f4ea',
      'WB': '#7ccea0',
    }
  };

  // Fixed points for the dots on the map matching the screenshot (Approximate SVG viewbox coords)
  markers = [
    { x: 120, y: 265 }, // Gujarat area
    { x: 125, y: 290 }, 
    { x: 140, y: 320 }, // MH border
    { x: 135, y: 335 },
    { x: 145, y: 340 }, // MH coast
    { x: 200, y: 355 }, // MH center
    { x: 190, y: 415 }, // Karnataka
    { x: 220, y: 415 }, // AP border
    { x: 170, y: 460 }, // Kerala/TN
    { x: 300, y: 285 }, // East coast
    { x: 160, y: 165 }, // Punjab
    { x: 170, y: 170 }, 
    { x: 160, y: 205 }, // Rajasthan
    { x: 175, y: 195 }, 
  ];

  getStateColor(stateId: string): string {
    const colorMap = this.dataMap[this.selectedMetric];
    return colorMap[stateId.toUpperCase()] || '#f5f6f8'; // Very pale gray for states with no data
  }

  getSelectedMetricLabel(): string {
    return this.metrics.find(m => m.value === this.selectedMetric)?.label || '';
  }

  onFilterChange() {
    // Angular handles template re-render and SVG fill bindings automatically
  }

  toggleExpand() {
    this.isExpanded = !this.isExpanded;
  }
}
