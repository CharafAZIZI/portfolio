import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((module) => module.HomeComponent),
    title: 'Charaf Azizi — Software Engineer & Full Stack Developer',
  },
  {
    path: 'projects/:slug',
    loadComponent: () => import('./features/projects/project-detail').then((module) => module.ProjectDetailComponent),
    title: 'Project — Charaf Azizi',
  },
  { path: '**', redirectTo: '' },
];
