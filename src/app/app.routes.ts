import { Routes } from '@angular/router';
import { Tasks } from './pages/tasks/tasks';
import { Home } from './pages/home/home';
import { TaskDetail } from './pages/task-detail/task-detail';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'signup',
    component: Signup
  },
  {
    path: 'tasks',
    component: Tasks,
    canActivate: [authGuard] 
  },
  {
    path: 'tasks/:id',
    component: TaskDetail,
    canActivate: [authGuard]
  }
];