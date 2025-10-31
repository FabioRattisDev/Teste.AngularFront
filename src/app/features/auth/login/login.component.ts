import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container mt-5" style="max-width:420px">
    <h3>Login</h3>
    <form (ngSubmit)="submit()" #f="ngForm">
      <div class="mb-3">
        <label class="form-label">Email</label>
        <input class="form-control" name="email" [(ngModel)]="email" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Senha</label>
        <input type="password" class="form-control" name="password" [(ngModel)]="password" required />
      </div>
      <button class="btn btn-primary w-100" [disabled]="f.invalid">Entrar</button>
      <button type="button" class="btn btn-link mt-2" (click)="goRegister()">Criar conta</button>
      <p class="text-danger mt-2" *ngIf="error">{{error}}</p>
    </form>
  </div>`
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = '';
    this.auth.login({ email: this.email, password: this.password })
      .subscribe({
        next: res => {
          this.auth.setToken(res.token);
          this.router.navigateByUrl('/users');
        },
        error: () => this.error = 'Credenciais inválidas'
      });
  }

  goRegister() { this.router.navigateByUrl('/auth/register'); }
}
