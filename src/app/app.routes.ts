import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./page/home/home').then((m) => m.Home),
  },
  {
    path: 'crypto/:symbol',
    loadComponent: () => import('./page/crpyto-detail/crpyto-detail').then((m) => m.CrpytoDetail),
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
];
