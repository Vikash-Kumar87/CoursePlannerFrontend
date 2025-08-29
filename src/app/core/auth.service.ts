import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface User {
  id?: string;
  name?: string;
  email: string;
  password?: string; // optional if backend returns it
  role?: 'student' | 'admin' | 'faculty';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userKey = 'user';
  private _user = signal<User | null>(null);
  private apiUrl = environment.apiBase;

  user = this._user.asReadonly();

  constructor(private http: HttpClient) {
    const user = localStorage.getItem(this.userKey);
    if (user) {
      this._user.set(JSON.parse(user));
    }
  }

  isLoggedIn() {
    return !!localStorage.getItem(this.userKey);
  }

  /** 🔹 Login against Spring Boot backend */
  login(email: string, password: string) {
    return this.http.post<User>(`${this.apiUrl}/login`, { email, password });
  }

  /** 🔹 Signup a new user */
  signup(payload: { name: string; email: string; password: string; role: string }) {
    return this.http.post<User>(`${this.apiUrl}/register`, payload);
  }

  /** 🔹 Save user in localStorage */
  saveAuth(user: User) {
    localStorage.setItem(this.userKey, JSON.stringify(user));
    this._user.set(user);
  }

  logout() {
    localStorage.removeItem(this.userKey);
    this._user.set(null);
    window.location.href = '/login';
  }
}
