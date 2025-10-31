import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container mt-5" style="max-width:420px">
    <h3>Registrar</h3>
    <form (ngSubmit)="submit()" #f="ngForm">
      <div class="mb-3">
        <label class="form-label">Nome</label>
        <input class="form-control" name="name" [(ngModel)]="name" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Email</label>
        <input class="form-control" name="email" [(ngModel)]="email" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Senha</label>
        <input type="password" class="form-control" name="password" [(ngModel)]="password" required />
      </div>
      <button class="btn btn-success w-100" [disabled]="f.invalid">Cadastrar</button>
      <p class="text-success mt-2" *ngIf="ok">Usuário criado! Faça login.</p>
      <p class="text-danger mt-2" *ngIf="error">{{error}}</p>
    </form>
  </div>`
})
export class RegisterComponent {
  name = ''; email = ''; password = '';
  ok = false; error = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.ok = false; this.error = '';
    this.auth.register({ name: this.name, email: this.email, password: this.password })
      .subscribe({
        next: () => { this.ok = true; setTimeout(() => this.router.navigateByUrl('/auth/login'), 800); },
        error: e => this.error = e?.error ?? 'Erro ao registrar'
      });
  }
}
