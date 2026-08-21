import { Component, Input, Output, EventEmitter, HostListener, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface MetricItem {
  funId:number,
  code: string;
  label: string;
  badgeClass: string;       // Custom CSS class or tailwind class for the item's badge
  locationsCount: number;
  employeesCount: number;
  color?: string;           // Dynamic hex background color code
}

@Component({
  selector: 'app-collapsible-metrics-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './collapsible-metrics-bar.component.html',
  styleUrl: './collapsible-metrics-bar.component.scss'
})
export class CollapsibleMetricsBarComponent implements AfterViewInit {
  @Input() FunctionId = 0;
  
  private _items: MetricItem[] = [];
  
  @Input() 
  set items(val: MetricItem[]) {
    this._items = val;
    setTimeout(() => this.checkScroll(), 200);
  }
  get items(): MetricItem[] {
    return this._items;
  }

  @Input() selectedCode: string = '';
  @Output() selectionChange = new EventEmitter<string>();

  isCollapsed = false;
  showLeftArrow = false;
  showRightArrow = false;

  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;

  ngAfterViewInit() {
    setTimeout(() => this.checkScroll(), 300);
  }

  checkScroll() {
    if (this.scrollContainer) {
      const element = this.scrollContainer.nativeElement;
      const tolerance = 5; // offset tolerance
      this.showLeftArrow = element.scrollLeft > tolerance;
      this.showRightArrow = element.scrollWidth - element.clientWidth - element.scrollLeft > tolerance;
    }
  }

  scrollLeft() {
    if (this.scrollContainer) {
      this.scrollContainer.nativeElement.scrollBy({ left: -250, behavior: 'smooth' });
    }
  }

  scrollRight() {
    if (this.scrollContainer) {
      this.scrollContainer.nativeElement.scrollBy({ left: 250, behavior: 'smooth' });
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Collapse when window scroll position is past 50px
    const scrollOffset = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const newCollapsed = scrollOffset > 50;
    if (this.isCollapsed !== newCollapsed) {
      this.isCollapsed = newCollapsed;
      // Trigger scroll check after layout transition completes (350ms)
      setTimeout(() => this.checkScroll(), 350);
    }
  }

  @HostListener('window:resize', [])
  onResize() {
    this.checkScroll();
  }

  selectItem(code: string) {
    this.selectedCode = code;
    this.selectionChange.emit(code);
  }
}
