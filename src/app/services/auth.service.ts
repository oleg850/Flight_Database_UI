import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // API URL - replace with your actual backend URL
  serverUrl: string = 'http://localhost:3000/api';

  // username var shared across components
  private usernameSource = new BehaviorSubject<string | null>(null); 
  username = this.usernameSource.asObservable(); // other components can subscribe or watch this value

  constructor(private http: HttpClient) { }

  // update global username
  setUsername(username: string): void {
    this.usernameSource.next(username);
    // Also store in localStorage for persistence across page refreshes
    localStorage.setItem('currentUser', username);
  }

  // remove global username on logout
  clearUsername(): void {
    this.usernameSource.next(null);
    localStorage.removeItem('currentUser');
  }

  register(user: any): Observable<any> {
    return this.http.post(`${this.serverUrl}/users/register`, user);
  }

  login(user: any): Observable<any> {
    // withCredentials: true param allows browser to receive token w/JWT back from API
    return this.http.post(`${this.serverUrl}/users/login`, user, { withCredentials: true });
  }

  logout(): Observable<any> {
    // pass authToken to API so server can remove it
    return this.http.get(`${this.serverUrl}/users/logout`, { withCredentials: true });
  }

  verifyCode(tempSession: any): Observable<any> {
    // send username + 2FA code to API for verification
    return this.http.post(`${this.serverUrl}/users/verify-code`, tempSession, { withCredentials: true });
  }

  // Check if user is currently logged in
  isLoggedIn(): boolean {
    return localStorage.getItem('currentUser') !== null;
  }

  // Get current username
  getCurrentUsername(): string | null {
    return localStorage.getItem('currentUser');
  }
}