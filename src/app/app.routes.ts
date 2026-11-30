import { Routes } from '@angular/router';
import { Hotelform } from './Features/hotelform/hotelform';
import { Hotellist } from './Features/hotellist/hotellist';
import { MainLayout } from './Layouts/main-layout/main-layout';
import { AuthLayout } from './Layouts/auth-layout/auth-layout';
import { Login } from './Features/login/login';



export const routes: Routes = [
     // Authentication Layout
  {
    path: '', component: AuthLayout, children: [
      { path: '',  redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login }

    
    ]
  },

  // Main Layout
  {
    path: '', component: MainLayout,  children: [

{ path: 'hotelform/:id', component: Hotelform },
{ path: 'hotelform', component: Hotelform },
{ path: 'hotellist', component: Hotellist }

    ]
  }
];
