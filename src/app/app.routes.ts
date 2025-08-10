import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home').then((m) => m.Home),
  },
  {
    path: 'api-data',
    loadComponent: () =>
      import('./components/api-data/api-data').then((m) => m.ApiData),
  },
  {
    path: 'form',
    loadComponent: () => import('./components/form/form').then((m) => m.Form),
  },
  {
    path: '**',
    redirectTo: '/home',
  },
];
