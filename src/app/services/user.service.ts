import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { AuthService } from './AuthService';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = environment.apiUrl;
  private token: string | null = null;

  constructor(private http: HttpClient, private auth: AuthService) {}

  // Register a new user
  register(user: any): Observable<any> {
    console.log('done', user);
    return this.http.post<any>(`${this.apiUrl}/register`, user);
  }

  // Login user
  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response: any) => {
        this.auth.setToken(response.token);
        this.auth.setUser(response.user);
      })
    );
  }

  // Logout user
  logout(): void {
    this.token = null;
    this.auth.logout();
  }

  // Get current user
  getCurrentUser(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/user`, {
      headers: this.auth.getAuthHeaders(),
    });
  }
  //get user by username (using this for rendering the profile in a dynamic way)
  getUserByUsername(username: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/users/${username}`, {
      headers: this.auth.getAuthHeaders(),
    });
  }

  // get users
  getUsers(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/users`, {
      headers: this.auth.getAuthHeaders(),
    });
  }
  // Update password
  updatePassword(
    currentPassword: string,
    newPassword: string
  ): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/update-password`,
      { currentPassword, newPassword },
      { headers: this.auth.getAuthHeaders() }
    );
  }
}
