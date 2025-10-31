import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface UserDto {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class UsersService {
  private base = environment.api;
  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<UserDto[]>(`${this.base}/users`);
  }
}
