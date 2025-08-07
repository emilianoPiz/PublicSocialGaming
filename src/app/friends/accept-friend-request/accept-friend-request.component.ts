import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/AuthService';
import { FriendService } from '../../services/friend.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-friend-requests',
  standalone: true,
  templateUrl: './accept-friend-request.component.html',
  styleUrls: ['./accept-friend-request.component.css'],
  imports: [NgFor, NgIf],
})
export class FriendRequestsComponent implements OnInit {
  pendingRequests: any[] = [];
  user: any = this.Auth.getUser();

  constructor(private Auth: AuthService, private friends: FriendService) {}

  ngOnInit(): void {
    this.loadPendingRequests();
  }

  loadPendingRequests(): void {
    const userId = this.user.id;
    this.friends.getPendingFriendRequests(userId).subscribe({
      next: (requests) => {
        this.pendingRequests = requests;
        console.log(requests);
      },
      error: (error) => {
        console.error('Error fetching pending friend requests:', error);
      },
    });
  }
  acceptRequest(requestId: number): void {
    this.friends.acceptFriendRequest(requestId).subscribe({
      next: (response) => {
        console.log('Friend request accepted:', response);
        this.loadPendingRequests(); // Refresh the list after accepting
      },
      error: (error) => {
        console.error('Error accepting friend request:', error);
      },
    });
  }

  rejectRequest(requestId: number): void {
    this.friends.deletePendingRequest(requestId).subscribe({
      next: (response) => {
        console.log('Friend request rejected:', response);
        this.loadPendingRequests(); // Refresh the list after rejecting
      },
      error: (error) => {
        console.error('Error rejecting friend request:', error);
      },
    });
  }
}
