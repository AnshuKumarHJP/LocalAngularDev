import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';
import { GlobalStoreService } from '@shared';

@Component({
  selector: 'app-theme-settings',
  standalone: true,
  imports: [CommonModule, DrawerModule, ButtonModule],
  templateUrl: './theme-settings.component.html',
  styleUrl: './theme-settings.component.scss'
})
export class ThemeSettingsComponent {
  globalStore = inject(GlobalStoreService);
  cdr = inject(ChangeDetectorRef);

  visible = false;

  readonly colors = [
    { name: 'Indigo', value: 'indigo', hex: '#4338ca' },
    { name: 'Red', value: 'red', hex: '#b91c1c' },
    { name: 'Green', value: 'green', hex: '#15803d' },
    { name: 'Orange', value: 'orange', hex: '#c2410c' },
    { name: 'Purple', value: 'purple', hex: '#6d28d9' }
  ];

  open() {
    this.visible = true;
    this.cdr.detectChanges();
  }

  close() {
    this.visible = false;
    this.cdr.detectChanges();
  }

  setPrimaryColor(color: string) {
    this.globalStore.updateState({ primaryColor: color });
    if (color === 'indigo' || color === 'default') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', color);
    }
  }

  setColorScheme(scheme: 'light' | 'dark') {
    this.globalStore.updateState({ colorScheme: scheme });
    if (scheme === 'dark') {
      document.documentElement.setAttribute('data-color-scheme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-color-scheme');
    }
  }
}
