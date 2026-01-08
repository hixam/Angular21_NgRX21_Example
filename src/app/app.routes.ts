import { Routes } from '@angular/router';
import { MyListComponent } from './components/my-list-component/my-list-component';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home-component/home-component').then(m =>m.HomeComponent)
  },
  {
    path: 'list',
    loadComponent: () =>
      import('./components/my-list-component/my-list-component').then(m => m.MyListComponent)
  },
  {
    path: "form",
    loadComponent: () =>
      import('./form/form').then(m => m.FormComponent)
  }
];
