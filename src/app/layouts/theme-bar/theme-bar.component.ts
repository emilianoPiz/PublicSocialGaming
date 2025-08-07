import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { NgFor, NgIf } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
  standalone: true,
  imports: [MatIconModule, NgFor, NgIf],
  selector: 'app-theme-bar',
  templateUrl: './theme-bar.component.html',
  styleUrls: ['./theme-bar.component.scss'],
})
export class ThemeBarComponent {
  constructor(private themeService: ThemeService) {}
  themeBarVisible = false;
  themes = [
    'light',
    'balanced',
    'vaporwave',
    'forest',
    'dark',
    'gold',
    'candy',
    'silver',
  ];

  toggleThemeBar() {
    this.themeBarVisible = !this.themeBarVisible;
  }

  changeTheme(theme: string) {
    this.themeService.switchTheme(theme);
  }
}
