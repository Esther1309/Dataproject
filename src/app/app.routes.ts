import { Routes } from '@angular/router';
import { Login } from './login/login'; 
import { Register}  from './register/register';
import { Landing } from './landing/landing';
export const routes: Routes = [
  { path: 'landing', component: Landing}, 
  { path: 'register', component: Register },
  { path: 'login', component: Login }

];