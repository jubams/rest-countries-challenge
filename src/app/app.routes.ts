import { Routes } from '@angular/router';
import { CountriesList } from './countries-list/countries-list';
import { Home } from './home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'country/:name',
    loadComponent: () => import('./country-page/country-page').then((m) => m.CountryPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
