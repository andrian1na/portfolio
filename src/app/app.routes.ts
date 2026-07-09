import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./pages/home/home').then(m => m.HomeComponent)
    },
    {
        path: 'about',
        loadComponent: () =>
        import('./pages/about/about').then(m => m.About)
    },
    {
        path: 'contact',
        loadComponent: () =>
            import('./pages/contact/contact').then(m => m.Contact)
    },
    {
        path: 'skills',
        loadComponent: () =>
            import('./pages/skills/skills').then(m => m.Skills)
    }
];
