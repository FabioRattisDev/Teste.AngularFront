import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService, UserDto } from '../../../shared/services/users.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="container mt-5">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3>Usuários</h3>
      <button class="btn btn-outline-danger" (click)="logout()">Sair</button>
    </div>

    <table class="table table-striped" *ngIf="users.length; else empty">
      <thead><tr><th>Nome</th><th>Email</th><th>Criado em</th></tr></thead>
      <tbody>
        <tr *ngFor="let u of users">
          <td>{{u.name}}</td>
          <td>{{u.email}}</td>
          <td>{{u.createdAt | date:'short'}}</td>
        </tr>
      </tbody>
    </table>

    <ng-template #empty>
      <p class="text-muted">Nenhum usuário.</p>
    </ng-template>
  </div>`
})
export class ListComponent {
  users: UserDto[] = [];
  constructor(private api: UsersService, private router: Router) {
    this.api.getAll().subscribe({
      next: (res) => this.users = res,
      error: (e) => {
        // se der 401, volta pro login
        if (e.status === 401) this.router.navigateByUrl('/auth/login');
      }
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigateByUrl('/auth/login');
  }
}
