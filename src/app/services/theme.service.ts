import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private activeTheme: 'light' | 'dark' = 'dark';

  setTheme(theme: 'light' | 'dark') {
    this.activeTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
  }

  getTheme(): 'light' | 'dark' {
    return this.activeTheme;
  }
  switchTheme(theme: string) {
    document.documentElement.setAttribute('data-theme', theme);
  }
}
