import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../services/user.service';
import { FriendRequestsComponent } from '../friends/accept-friend-request/accept-friend-request.component';
import { MatButton } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { FriendService } from '../services/friend.service';
import { FriendsComponent } from '../friends/friends.component';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  standalone: true,
  imports: [MatButton, FormsModule, FriendRequestsComponent, FriendsComponent],
})
export class ProfileComponent implements OnInit {
  user!: any;
  isCurrentUser: boolean = true;
  senderId!: number | null;
  receiverUserId!: number;
  currentPassword: string = '';
  newPassword: string = '';
  passwordUpdateSuccess: boolean = false;
  passwordUpdateError: string = '';

  userInfoItems: Array<{ icon: string; title: string; value: any }> = [];

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private friends: FriendService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    const username = this.route.snapshot.paramMap.get('username');
    if (username) {
      this.isCurrentUser = false;
      this.userService.getUserByUsername(username).subscribe(
        (user) => {
          this.user = user;
          this.populateUserInfoItems();
        },
        (error) => {
          console.error('Error fetching user data:', error);
        }
      );
    } else {
      this.user = this.userService.getCurrentUser();
      this.populateUserInfoItems();
    }

    if (isPlatformBrowser(this.platformId)) {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          this.senderId = user.id;
        } catch (e) {
          console.error('Error parsing user data from localStorage:', e);
        }
      } else {
        console.error('User data is not found in localStorage.');
      }
    }
  }

  sendFriendRequest() {
    if (!this.senderId) {
      console.error('Cannot send friend request: Sender ID is null.');
      return;
    }

    this.receiverUserId = this.user.id;
    this.friends
      .sendFriendRequest(this.senderId, this.receiverUserId)
      .subscribe(
        (response) => {},
        (error) => {
          console.error('Error sending friend request:', error);
        }
      );
    console.log(this.receiverUserId, this.senderId);
  }

  updatePassword() {
    if (this.currentPassword && this.newPassword) {
      this.userService
        .updatePassword(this.currentPassword, this.newPassword)
        .subscribe(
          () => {
            this.passwordUpdateSuccess = true;
            this.passwordUpdateError = '';
          },
          (error) => {
            this.passwordUpdateSuccess = false;
            this.passwordUpdateError =
              'Error updating password: ' + error.message;
          }
        );
    } else {
      this.passwordUpdateError = 'Please fill in both fields.';
    }
  }

  private populateUserInfoItems() {
    this.userInfoItems = [
      { icon: 'people', title: 'Friends', value: this.user.friends },
      {
        icon: 'sports_esports',
        title: 'Favourite Games',
        value: this.user.favouriteGames,
      },
      {
        icon: 'play_circle_filled',
        title: 'Now Playing',
        value: this.user.nowPlaying,
      },
      { icon: 'chat', title: 'Threads', value: this.user.threads },
    ];
  }
}
