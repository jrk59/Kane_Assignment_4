import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        pathMatch: 'full',
        loadComponent: () => {
            return import('./pages/home/home').then((m) => m.Home)
        },
    },
    {
        path:'checkout',
        pathMatch: 'full',
        loadComponent: () => {
            return import('./pages/checkout/checkout').then((m) => m.Checkout)
        },
    }
    
];
