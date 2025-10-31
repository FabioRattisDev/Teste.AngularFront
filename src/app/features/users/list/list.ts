import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.html'
})
export class UsersListComponent implements OnInit {
  users: any[] = [];
  private api = environment.api;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>(`${this.api}/auth/users`)
      .subscribe(res => this.users = res);
  }
}
