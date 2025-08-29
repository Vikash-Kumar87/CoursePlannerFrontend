import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private key = 'theme';
  private dark = false;

  constructor() {
    const saved = localStorage.getItem(this.key);
    this.dark = saved ? saved === 'dark' : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.apply();
  }

  toggle() {
    this.dark = !this.dark;
    localStorage.setItem(this.key, this.dark ? 'dark' : 'light');
    this.apply();
  }

  isDark() { return this.dark; }

  private apply() {
    const root = document.documentElement;
    if (this.dark) root.classList.add('dark'); else root.classList.remove('dark');
  }
}
