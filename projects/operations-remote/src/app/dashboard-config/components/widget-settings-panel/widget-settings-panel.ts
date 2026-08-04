import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GridsterItemConfig } from 'angular-gridster2';

@Component({
  selector: 'app-widget-settings-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './widget-settings-panel.html',
  styleUrl: './widget-settings-panel.scss'
})
export class WidgetSettingsPanelComponent {
  @Input() selectedItem: GridsterItemConfig | null = null;
  @Output() closePanel = new EventEmitter<void>();
  @Output() settingsChanged = new EventEmitter<void>();

  activeTab: 'content' | 'data' | 'style' | 'advanced' = 'content';

  onSettingsChange() {
    this.settingsChanged.emit();
  }
}
