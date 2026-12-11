import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.page').then((m) => m.DashboardPage),
  },
  {
    path: 'materias',
    loadComponent: () => import('./materias/materias.page').then((m) => m.MateriasPage),
  },
  {
    path: 'tareas',
    loadComponent: () => import('./tareas/tareas.page').then((m) => m.TareasPage),
  },
  {
    path: 'calendario',
    loadComponent: () => import('./calendario/calendario.page').then((m) => m.CalendarioPage),
  },
  {
    path: 'avisos',
    loadComponent: () => import('./avisos/avisos.page').then((m) => m.AvisosPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register.page').then((m) => m.RegisterPage),
  },
];
