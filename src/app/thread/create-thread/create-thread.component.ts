import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ThreadService } from '../../services/thread.service';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-create-thread',
  templateUrl: './create-thread.component.html',
  styleUrls: ['./create-thread.component.scss'],
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    CommonModule,
  ],
})
export class CreateThreadComponent {
  title: string = '';
  description: string = '';
  mainComment: string = '';
  typeOfPost: any[] = [
    { value: 'value1', viewValue: 'Bug Report' },
    { value: 'value2', viewValue: 'Discussion' },
    { value: 'value3', viewValue: 'Rant' },
    { value: 'value4', viewValue: 'Help' },
  ];

  constructor(
    public dialogRef: MatDialogRef<CreateThreadComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private threadService: ThreadService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  onNoClick(): void {
    this.dialogRef.close();
  }

  createThread(form: NgForm): void {
    if (form.valid) {
      let userId: string | null = null;

      if (isPlatformBrowser(this.platformId)) {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        userId = user.name;
      }

      if (userId) {
        this.threadService
          .createThread(
            this.title,
            this.description,
            this.data.gameTitle,
            userId,
            this.mainComment
          )
          .subscribe({
            next: (thread) => {
              console.log('Thread created successfully:', thread);
              this.dialogRef.close(thread);
            },
            error: (error) => {
              console.error('Error creating thread:', error);
            },
          });
      } else {
        console.error('User ID is not available.');
      }
    }
  }
}
