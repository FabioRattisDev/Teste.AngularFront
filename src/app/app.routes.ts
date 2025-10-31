import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'auth/login' },

  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: 'users',
    loadChildren: () => import('./features/users/users.routes').then(m => m.USERS_ROUTES)
  },

  { path: '**', redirectTo: 'auth/login' },

  {
  path: 'users',
  loadComponent: () =>
    import('./features/users/list/list.component').then(m => m.ListComponent),
  canActivate: [authGuard]
  },

];
