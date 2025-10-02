import { Routes } from '@angular/router';
import { Home } from './pages/home/home/home';
import { Signin } from './pages/signin/signin/signin';
import { Signout } from './pages/signout/signout/signout';
import { Notfound } from './shared/components/notfound/notfound/notfound';
import { unloginGuard } from './core/guards/unlogin/unlogin-guard';
import { loginGuard } from './core/guards/login/login-guard';

export const routes: Routes = [
  {path:"" , redirectTo:"home", pathMatch:"full"},
  {path:"home" , component:Home , title:"Home" , canActivate:[unloginGuard]},
  {path:"signin" , component:Signin , title:"Signin" , canActivate:[loginGuard]},
  {path:"signout" , component:Signout , title:"Signout" , canActivate:[loginGuard]},
  {path:"**" , component:Notfound , title:"Notfound"},
];
