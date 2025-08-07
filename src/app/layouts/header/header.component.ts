import { Component, OnInit, ViewChild, Inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from '../../services/user.service';
import { ThemeService } from '../../services/theme.service';
import { MatMenuTrigger, MatMenu, MatMenuItem } from '@angular/material/menu';
import {
  MatSidenav,
  MatSidenavContainer,
  MatSidenavContent,
} from '@angular/material/sidenav';
import { MatNavList, MatListItem } from '@angular/material/list';
import { CommonModule, NgIf, isPlatformBrowser } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton, MatButton } from '@angular/material/button';
import { ThemeBarComponent } from '../theme-bar/theme-bar.component';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  standalone: true,
  imports: [
    MatIconButton,
    MatIcon,
    RouterLink,
    MatButton,
    MatMenuTrigger,
    MatMenu,
    MatMenuItem,
    MatSidenavContainer,
    MatSidenav,
    MatNavList,
    MatListItem,
    MatSidenavContent,
    RouterOutlet,
    ThemeBarComponent,
    CommonModule,
  ],
})
export class HeaderComponent implements OnInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  @ViewChild(MatMenuTrigger) menuTrigger!: MatMenuTrigger;

  constructor(
    private router: Router,
    private userService: UserService,
    private themeService: ThemeService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {}

  isLoggedIn(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem('token');
    }
    return false;
  }

  toggleSidenav(): void {
    this.sidenav.toggle();
  }

  logout(): void {
    this.userService.logout();
  }

  openMenu(): void {
    this.menuTrigger.openMenu();
  }

  toggleTheme(event: Event): void {
    event.preventDefault();
    const newTheme = this.themeService.getTheme();
    if (newTheme === 'light') {
      this.themeService.setTheme('dark');
    } else if (newTheme === 'dark') {
      this.themeService.setTheme('light');
    } else {
      console.log('something went wrong');
    }
  }

  changeTheme(theme: string): void {
    this.themeService.switchTheme(theme);
  }
}
