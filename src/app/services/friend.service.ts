import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './AuthService';

@Injectable({
  providedIn: 'root',
})
export class FriendService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient, private auth: AuthService) {}

  sendFriendRequest(
    senderUserId: number,
    receiverUserId: number
  ): Observable<any> {
    return this.http.post(`${this.apiUrl}/friends/request`, {
      senderUserId,
      receiverUserId,
    });
  }

  getPendingFriendRequests(userId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/friends/requests/${userId}`, {
      headers: this.auth.getAuthHeaders(),
    });
  }

  acceptFriendRequest(requestId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/friends/accept`, { requestId });
  }

  getFriends(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/friends/${userId}`);
  }

  getUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/users`);
  }

  deletePendingRequest(requestId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/friend-request/${requestId}`, {
      headers: this.auth.getAuthHeaders(),
    });
  }
  deleteFriendship(friendshipId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/friendship/${friendshipId}`);
  }
}
