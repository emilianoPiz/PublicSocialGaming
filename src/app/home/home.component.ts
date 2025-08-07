import {
  Component,
  OnInit,
  Inject,
  AfterViewInit,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { trigger, style, transition, animate } from '@angular/animations';
import { GamesComponent } from './games/games.component';
import { RouterLink } from '@angular/router';
import { NgIf, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { SpinnerComponent } from '../layouts/spinner/spinner.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate(
          '1s ease-out',
          style({ opacity: 1, transform: 'translateY(0)' })
        ),
      ]),
    ]),
  ],
  standalone: true,
  imports: [NgIf, RouterLink, SpinnerComponent, GamesComponent],
})
export class HomeComponent implements OnInit, AfterViewInit {
  user: any = null;
  assetsPath: string = 'assets/';
  isGamesVisible = false;

  @ViewChild('featuredGames', { static: false }) featuredGames!: ElementRef;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      if (token) {
        const userInfo = localStorage.getItem('user');
        this.user = userInfo ? JSON.parse(userInfo) : null;
      }
    }
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId) && this.featuredGames) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.isGamesVisible = true;
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 } // Trigger when 10% of the element is visible
      );

      observer.observe(this.featuredGames.nativeElement);
    }
  }
}
