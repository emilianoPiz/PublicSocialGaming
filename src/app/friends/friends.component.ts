import { Component, OnInit } from '@angular/core';
import { FriendService } from '../services/friend.service';
import { AuthService } from '../services/AuthService';
import { Router } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-friends-list',
  templateUrl: './friends.component.html',
  styleUrls: ['./friends.component.css'],
  standalone: true,
  imports: [NgFor],
})
export class FriendsComponent implements OnInit {
  user: any = this.Auth.getUser();
  friends: any[] = [];
  userId = +this.user.id;

  constructor(
    private friendService: FriendService,
    private Auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.friendService.getFriends(this.userId).subscribe((response) => {
      if (response && Array.isArray(response.friends)) {
        this.friends = response.friends;
      } else {
        console.error(
          'The response is not an object with an array under "friends" key:',
          response
        );
      }
    });
  }
  messageFriend(friendId: number): void {
    this.router.navigate(['/chat', friendId]);
  }
  unfriend(friendshipId: number): void {
    if (confirm('Are you sure you want to unfriend this user?')) {
      this.friendService.deleteFriendship(friendshipId).subscribe(
        (response) => {
          this.friends = this.friends.filter(
            (friend) => friend.id !== friendshipId
          );
        },
        (error) => {
          console.error('Error deleting friendship:', error);
        }
      );
    }
  }
}
