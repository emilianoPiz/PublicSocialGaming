import { Component, HostListener, OnInit, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatAnchor, MatFabButton } from '@angular/material/button';
import { MatListSubheaderCssMatStyler } from '@angular/material/list';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  standalone: true,
  imports: [MatListSubheaderCssMatStyler, MatAnchor, MatFabButton, MatIcon],
})
export class FooterComponent implements OnInit {
  thisYear: number = new Date().getFullYear();
  footerSections = [
    {
      title: 'Piattaforma di Gioco',
      links: ['Company', 'About Us', 'Career'],
    },
    {
      title: 'Platforms',
      links: ['PIATTAFORMA'],
    },
    {
      title: 'Service',
      links: ['Support', 'Account'],
    },
    {
      title: 'Connect',
      links: ['Contact Us', 'FAQ'],
    },
  ];

  showScrollButton = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {}

  scrollToTop() {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (isPlatformBrowser(this.platformId)) {
      this.showScrollButton = window.pageYOffset > 100;
    }
  }
}
