import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'email', pathMatch: 'full' },
  { path: 'email', loadComponent: () => import('./email/email').then((m) => m.Email) },
];
