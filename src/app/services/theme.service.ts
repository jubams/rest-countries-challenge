import { inject, Injectable, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';

const LS_KEY = 'theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private doc = inject(DOCUMENT);

  private _isDarkMode = signal(this.initDark());
  isDarkMode = this._isDarkMode.asReadonly();

  constructor() {
    this.apply(this._isDarkMode());
  }

  isDarkModeEnabled(): boolean {
    return this._isDarkMode();
  }

  toggleTheme() {
    this._isDarkMode.update((current) => !current);
    const dark = this._isDarkMode();
    this.apply(dark);
    localStorage.setItem(LS_KEY, dark ? 'dark' : 'light');
  }

  private apply(dark: boolean) {
    const root = this.doc.documentElement;
    root.classList.toggle('dark', dark);
  }

  private initDark(): boolean {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) {
      return saved === 'dark';
    }
    return false; // Default to light mode
  }
}
