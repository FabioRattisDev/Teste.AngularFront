import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = environment.api;

  constructor(private http: HttpClient) {}

  login(payload: { email: string; password: string }) {
    return this.http.post<{ token: string }>(`${this.base}/auth/login`, payload);
  }

  register(payload: { name: string; email: string; password: string }) {
    return this.http.post(`${this.base}/auth/register`, payload, { responseType: 'text' });
  }

  setToken(t: string) { localStorage.setItem('token', t); }
  logout() { localStorage.removeItem('token'); }
}
