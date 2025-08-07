import { Injectable, Inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThreadService {
  private apiUrl = environment.apiUrl;
  private baseUrl = `${this.apiUrl}/threads`;
  typeOfPost: string[] = ['Rant', 'Discussion', 'Help', 'Bug Report'];

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  createThread(
    title: string,
    description: string,
    gameTitle: string,
    userId: string,
    mainComment: string
  ): Observable<any> {
    const body = { title, description, gameTitle, userId, mainComment };
    return this.http.post<any>(`${this.apiUrl}/createthreads`, body);
  }

  getThreadsByGame(gameId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/game/${gameId}`);
  }

  getAllThreads(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/all`);
  }

  postComment(
    content: string,
    userId: number,
    threadId: number
  ): Observable<any> {
    return this.http.post(`${this.apiUrl}/comments`, {
      content,
      userId,
      threadId,
    });
  }

  getCommentsByThread(threadId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/comments/thread/${threadId}`);
  }

  deleteComment(id: number): Observable<any> {
    let headers = new HttpHeaders();

    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      if (token) {
        headers = headers.set('Authorization', `Bearer ${token}`);
      }
    }

    return this.http.delete(`${this.apiUrl}/comment/${id}`, { headers });
  }
}
