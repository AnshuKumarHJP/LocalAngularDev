import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ui-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="ui-card" [class.no-padding]="noPadding">
      <ng-content></ng-content>
    </div>
  `,
  styleUrls: ['./ui-card.component.scss']
})
export class UiCardComponent {
  @Input() noPadding: boolean = false;
}
