import { Component, OnInit, Inject } from '@angular/core';
import { ThreadService } from '../../services/thread.service';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { MatButton } from '@angular/material/button';
import { MatInput } from '@angular/material/input';
import { MatFormField } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { RouterLink } from '@angular/router';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardSubtitle,
  MatCardContent,
} from '@angular/material/card';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { SearchBarComponent } from '../../search-bar/search-bar.component';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-thread-list',
  templateUrl: './thread-list.component.html',
  styleUrls: ['./thread-list.component.scss'],
  animations: [
    trigger('cardHover', [
      state(
        'hover',
        style({
          transform: 'translateY(-5px)',
          boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)',
        })
      ),
      state(
        'default',
        style({
          transform: 'translateY(0)',
          boxShadow: 'none',
        })
      ),
      transition('default <=> hover', animate('300ms ease-in-out')),
    ]),
  ],
  standalone: true,
  imports: [
    CommonModule,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    RouterLink,
    MatDivider,
    FormsModule,
    MatFormField,
    MatInput,
    MatButton,
    SearchBarComponent,
  ],
})
export class ThreadListComponent implements OnInit {
  user: any;
  userName: string = '';
  threads: any[] = [];
  displayedThreads: any[] = [];
  newCommentContent!: string;
  hoverStates: string[] = [];
  addCommentForm: boolean = false;
  searchTerm: string = '';

  constructor(
    private threadService: ThreadService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.user = JSON.parse(localStorage.getItem('user') || '{}');
      this.userName = this.user.name;
    }

    this.loadThreads();
  }

  loadThreads(): void {
    this.threadService.getAllThreads().subscribe({
      next: (data) => {
        this.threads = data;
        this.filterThreads();
        this.threads.forEach((thread) => {
          this.threadService
            .getCommentsByThread(thread.id)
            .subscribe((comments) => {
              thread.comments = comments;
            });
        });
      },
      error: (err) => {
        console.error('Error fetching threads:', err);
      },
    });
  }

  filterThreads() {
    this.displayedThreads = this.threads.filter(
      (thread) =>
        thread.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        thread.description
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase()) ||
        thread.mainComment
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase()) ||
        thread.userId
          .toLowerCase()
          .includes(this.searchTerm.toLocaleLowerCase()) ||
        thread.gameTitle
          .toLocaleLowerCase()
          .includes(this.searchTerm.toLocaleLowerCase())
    );
    this.hoverStates = new Array(this.displayedThreads.length).fill('default');
  }

  addComment(threadId: number, content: string): void {
    if (isPlatformBrowser(this.platformId)) {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const userId = user.name;

      if (!userId) {
        console.error('User ID not found in local storage');
        return;
      }

      if (!content.trim()) {
        console.error('Comment content is empty');
        return;
      }

      this.threadService.postComment(content, userId, threadId).subscribe({
        next: (comment) => {
          const thread = this.threads.find((t) => t.id === threadId);
          if (thread) {
            thread.comments.push(comment);
          }
          this.newCommentContent = '';
        },
        error: (err) => {
          console.error('Error adding comment:', err);
        },
      });
    }
  }

  onMouseEnter(index: number): void {
    this.hoverStates[index] = 'hover';
  }

  onMouseLeave(index: number): void {
    this.hoverStates[index] = 'default';
  }

  deleteComment(threadId: number, commentId: number): void {
    this.threadService.deleteComment(commentId).subscribe({
      next: () => {
        const thread = this.threads.find((t) => t.id === threadId);
        if (thread) {
          thread.comments = thread.comments.filter(
            (comment: any) => comment.id !== commentId
          );
        }
      },
      error: (err) => {
        console.error('Error deleting comment:', err);
      },
    });
  }

  onAddCommentForm() {
    this.addCommentForm = !this.addCommentForm;
  }

  onSearch(searchTerm: string) {
    this.searchTerm = searchTerm;
    this.filterThreads();
  }
}
