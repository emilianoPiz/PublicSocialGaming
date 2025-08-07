import { Component, Renderer2, OnInit, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  constructor(
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const prefersDarkScheme = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches;
      if (prefersDarkScheme) {
        this.renderer.setAttribute(
          document.documentElement,
          'data-theme',
          'dark'
        );
      } else {
        this.renderer.setAttribute(
          document.documentElement,
          'data-theme',
          'light'
        );
      }
    }
  }
}
