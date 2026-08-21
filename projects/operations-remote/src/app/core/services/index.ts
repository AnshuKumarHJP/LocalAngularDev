import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SessionStorage {
  getSessionStorage(key: string): any { return null; }
  setSessionStorage(key: string, value: string): void {}
}
