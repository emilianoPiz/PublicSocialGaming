import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { GameService } from '../../services/games.service';
import { Router } from '@angular/router';
import { MatAnchor, MatButton } from '@angular/material/button';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardImage,
  MatCardContent,
  MatCardActions,
} from '@angular/material/card';
import { NgIfContext } from '@angular/common';
import { SearchBarComponent } from '../../search-bar/search-bar.component';

@Component({
  selector: 'app-games',
  templateUrl: './games.component.html',
  styleUrls: ['./games.component.scss'],
  standalone: true,
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardImage,
    MatCardContent,
    MatCardActions,
    MatAnchor,
    MatButton,
    SearchBarComponent,
  ],
})
export class GamesComponent implements OnInit {
  games: any[] = [];
  filteredGames: any[] = [];
  displayedGames: any[] = [];
  currentIndex: number = 0;
  pageSize: number = 20;
  searchTerm: string = '';

  @ViewChild('noGamesTemplate', { static: true })
  noGamesTemplate!: TemplateRef<NgIfContext<number>>;

  constructor(private gameService: GameService, private router: Router) {}

  ngOnInit() {
    this.fetchGames();
  }

  fetchGames() {
    this.gameService.getGames().subscribe({
      next: (res: any) => {
        this.games = res;
        this.filteredGames = this.games;
        this.loadMoreGames();
      },
      error: (err) => console.error('Error fetching games:', err),
    });
  }

  loadMoreGames() {
    const nextIndex = this.currentIndex + this.pageSize;
    const nextGames = this.filteredGames.slice(this.currentIndex, nextIndex);
    this.displayedGames = this.displayedGames.concat(nextGames);
    this.currentIndex = nextIndex;
  }

  filterGames() {
    this.filteredGames = this.games.filter(
      (game) =>
        game.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        game.short_description
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase())
    );
    this.resetDisplayedGames();
  }

  goToGameDetails(id: string) {
    this.router.navigate(['/game', id]);
  }

  trackById(index: number, game: any): any {
    return game.id;
  }

  onSearch(searchTerm: string) {
    this.searchTerm = searchTerm;
    this.filterGames();
  }

  resetDisplayedGames() {
    this.displayedGames = [];
    this.currentIndex = 0;
    this.loadMoreGames();
  }
}
