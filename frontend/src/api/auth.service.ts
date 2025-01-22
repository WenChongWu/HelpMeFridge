import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isLoggedInSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  isLoggedIn$: Observable<boolean> = this.isLoggedInSubject.asObservable();

  constructor() {
    const storedLoginState = localStorage.getItem('isLoggedIn');
    const storedToken = localStorage.getItem('authToken');
    if (storedLoginState === 'true' && storedToken) {
      this.isLoggedInSubject.next(true);
    }
  }

  login(username: string, password: string): boolean {
    if (username === 'test' && password === 'password') {
      this.isLoggedInSubject.next(true);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('authToken', 'demo-token');
      return true;
    }
    return false;
  }

  logout(): void {
    this.isLoggedInSubject.next(false); // Update BehaviorSubject
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('authToken');
  }

  isAuthenticated(): boolean {
    return this.isLoggedInSubject.getValue();
  }

  getAuthToken(): string {
    const token = localStorage.getItem('authToken');
    if (!token) {
      throw new Error('Authentication token is missing. Please log in.');
    }
    return token;
  }

  getAuthHeaders(): HeadersInit {
    const token = this.getAuthToken();
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
  }
}
