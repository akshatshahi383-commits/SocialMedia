import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'your-backend-api-url'; // Replace with your API URL
  private loggedIn = new BehaviorSubject<boolean>(false);

  constructor(private http: HttpClient) {
    this.loggedIn.next(!!localStorage.getItem('token') || !!localStorage.getItem('user'));
  }

  isAuthenticated(): boolean {
    console.log('isAuthenticated: user =', localStorage.getItem('user'));
    return !!localStorage.getItem('user'); // Or check 'token' if using tokens
  }

  login(credentials: { email: string, password: string }): Observable<any> {
    // Simulate API call (replace with real HTTP request)
    return of({ token: 'fake-token', user: { email: credentials.email, username: credentials.email.split('@')[0] } }).pipe(
      map((response) => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        this.loggedIn.next(true);
        console.log('AuthService: Login successful, token set');
        return response;
      }),
      catchError((err) => {
        console.error('AuthService: Login error', err);
        throw err;
      })
    );
    // For real API:
    // return this.http.post(`${this.apiUrl}/login`, credentials).pipe(...)
  }

  register(userData: { username: string, email: string, password: string }): Observable<any> {
    // Simulate API call (replace with real HTTP request)
    return of({ success: true }).pipe(
      map((response) => {
        console.log('AuthService: Registration successful');
        return response;
      }),
      catchError((err) => {
        console.error('AuthService: Registration error', err);
        throw err;
      })
    );
    // For real API:
    // return this.http.post(`${this.apiUrl}/register`, userData).pipe(...)
  }

  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    this.loggedIn.next(false);
    console.log('AuthService: Logged out');
  }
}