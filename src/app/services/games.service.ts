import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  constructor(private http: HttpClient) {}

  getGames(): Observable<any> {
    const headers = new HttpHeaders({
      'X-RapidAPI-Key': 'a4ed8a55a2msh1378adfa845656ap14af91jsn2fc63de9232a',
      'X-RapidAPI-Host': 'free-to-play-games-database.p.rapidapi.com',
    });

    // Make the HTTP GET request with the specified headers
    return this.http.get(
      'https://free-to-play-games-database.p.rapidapi.com/api/games',
      { headers }
    );
  }
  getGamesByPlatform(): Observable<any> {
    const headers = new HttpHeaders({
      'X-RapidAPI-Key': 'a4ed8a55a2msh1378adfa845656ap14af91jsn2fc63de9232a',
      'X-RapidAPI-Host': 'free-to-play-games-database.p.rapidapi.com',
    });
    const params = new HttpParams().set('platform', 'playstation');

    // Make the HTTP GET request with the specified headers and parameters
    return this.http.get(
      'https://free-to-play-games-database.p.rapidapi.com/api/games',
      { headers, params }
    );
  }
  getGameById(id: string): Observable<any> {
    const headers = new HttpHeaders({
      'X-RapidAPI-Key': 'a4ed8a55a2msh1378adfa845656ap14af91jsn2fc63de9232a',
      'X-RapidAPI-Host': 'free-to-play-games-database.p.rapidapi.com',
    });

    const params = new HttpParams().set('id', id);

    // Make the HTTP GET request with the specified headers and parameters
    return this.http.get(
      'https://free-to-play-games-database.p.rapidapi.com/api/game',
      { headers, params }
    );
  }
  getSortedGames(): Observable<any> {
    const headers = new HttpHeaders({
      'X-RapidAPI-Key': 'a4ed8a55a2msh1378adfa845656ap14af91jsn2fc63de9232a',
      'X-RapidAPI-Host': 'free-to-play-games-database.p.rapidapi.com',
    });

    const params = new HttpParams().set('sort-by', 'alphabetical');

    // Make the HTTP GET request with the specified headers and parameters
    return this.http.get(
      'https://free-to-play-games-database.p.rapidapi.com/api/games',
      { headers, params }
    );
  }
}
