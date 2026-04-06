import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home').then(c => c.Home)
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then(c => c.Login)
    },
    {
        path: 'sobre-mi',
        loadComponent: () => import('./pages/about-me/about-me').then(c => c.AboutMe)
    },
    {
        path: '**',
        loadComponent: () => import('./pages/error/error').then(c => c.Error)
    }
];
