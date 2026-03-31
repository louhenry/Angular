import { Routes } from '@angular/router';
import { HomePagesComponent } from './shared/pages/home-pages/home-pages.component';


export const routes: Routes = [
  {
    path: '',
    component: HomePagesComponent,
  },
  {
    path: 'country',
    loadChildren: () => import('./country/country.routes')
  },
  {
    path: '**',
    redirectTo: ''
  }
];
