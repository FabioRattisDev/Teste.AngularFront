import { Routes } from '@angular/router';
import { ListComponent } from './list.component';
import { authGuard } from '../../../shared/guards/auth.guard';

export const USERS_ROUTES: Routes = [
  { path: '', component: ListComponent, canActivate: [authGuard] } // guard protegido
];
