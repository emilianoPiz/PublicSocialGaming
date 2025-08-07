import { Component, OnInit, Inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GameService } from '../../../services/games.service';
import { MatDialog } from '@angular/material/dialog';
import { MatAnchor, MatButton } from '@angular/material/button';
import { MatGridList, MatGridTile } from '@angular/material/grid-list';
import {
  MatCard,
  MatCardImage,
  MatCardTitle,
  MatCardContent,
} from '@angular/material/card';
import { NgIf, NgFor, isPlatformBrowser, CommonModule } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { CreateThreadComponent } from '../../../thread/create-thread/create-thread.component';

@Component({
  selector: 'app-game-detail',
  templateUrl: './game-detail.component.html',
  styleUrls: ['./game-detail.component.css'],
  standalone: true,
  imports: [
    NgIf,
    MatCard,
    MatCardImage,
    MatCardTitle,
    MatCardContent,
    MatGridList,
    NgFor,
    MatGridTile,
    MatAnchor,
    MatButton,
    CommonModule,
  ],
})
export class GameDetailComponent implements OnInit {
  game: any;
  user: any;

  constructor(
    private route: ActivatedRoute,
    private gameService: GameService,
    public dialog: MatDialog,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const gameId = params['id'];
      this.gameService.getGameById(gameId).subscribe((res: any) => {
        this.game = res;
      });
    });

    if (isPlatformBrowser(this.platformId)) {
      const user = localStorage.getItem('user');
      if (user) {
        this.user = JSON.parse(user);
      }
    }
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(CreateThreadComponent, {
      width: '500px',
      data: { gameTitle: this.game.title, userId: this.user?.id },
    });

    dialogRef.afterClosed().subscribe((result) => {
      //qui possiamo inserire logica per fare cose dopo che si è chiuso il modale
    });
  }
}
