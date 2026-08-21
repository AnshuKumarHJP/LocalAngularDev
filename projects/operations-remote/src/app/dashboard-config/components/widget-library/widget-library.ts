import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-widget-library',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './widget-library.html'
})
export class WidgetLibraryComponent {
  @Input() libraryCategory!: string;
  @Input() libraryCategories: string[] = [];
  @Input() filteredLibraryWidgets: any[] = [];

  @Output() setCategory = new EventEmitter<string>();
  @Output() addWidget = new EventEmitter<any>();
  @Output() libraryDragStart = new EventEmitter<any>();
  @Output() closeLibrary = new EventEmitter<void>();

  searchQuery = '';

  get searchedAndGroupedWidgets() {
    const query = this.searchQuery.toLowerCase();
    const filtered = this.filteredLibraryWidgets.filter(w => w.name.toLowerCase().includes(query));
    
    // Group by category for the headers (e.g. DATA WIDGETS)
    const groups: { [key: string]: any[] } = {};
    filtered.forEach(w => {
      let cat = w.category.toUpperCase();
      if (cat === 'DATA') cat = 'DATA WIDGETS';
      else if (cat === 'CHART') cat = 'CHARTS';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(w);
    });
    
    // Convert to array
    return Object.keys(groups).map(key => ({ category: key, widgets: groups[key] }));
  }
}
