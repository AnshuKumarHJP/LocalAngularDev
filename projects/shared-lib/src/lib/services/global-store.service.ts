import { Injectable, signal, computed } from '@angular/core';

export interface GlobalState {
  user: any | null;
  theme: string;
  colorScheme: 'light' | 'dark';
  primaryColor: string;
  sidebarExpanded: boolean;
  activeModule: string;
  [key: string]: any; // Allow custom keys for dynamic state
}

const initialState: GlobalState = {
  user: { name: 'Admin User', role: 'HR Manager' },
  theme: 'default',
  colorScheme: 'light',
  primaryColor: 'indigo',
  sidebarExpanded: true,
  activeModule: 'Dashboard'
};

@Injectable({
  providedIn: 'root'
})
export class GlobalStoreService {
  // Core state signal
  private state = signal<GlobalState>(initialState);

  // Expose the raw signal (read-only) to components
  readonly selectState = this.state.asReadonly();

  // Computed signals for specific slices of state
  readonly user = computed(() => this.state().user);
  readonly theme = computed(() => this.state().theme);
  readonly colorScheme = computed(() => this.state().colorScheme);
  readonly primaryColor = computed(() => this.state().primaryColor);
  readonly sidebarExpanded = computed(() => this.state().sidebarExpanded);
  readonly activeModule = computed(() => this.state().activeModule);

  /**
   * Update a specific slice of the state
   * @param partialState - An object containing the state properties you want to update
   */
  updateState(partialState: Partial<GlobalState>) {
    this.state.update(currentState => ({
      ...currentState,
      ...partialState
    }));
  }

  /**
   * Set a dynamic key-value pair in the state
   */
  setVariable(key: string, value: any) {
    this.state.update(currentState => ({
      ...currentState,
      [key]: value
    }));
  }

  /**
   * Get a dynamic variable from the state
   */
  getVariable(key: string): any {
    return this.state()[key];
  }
}
