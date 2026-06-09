import { Routes } from '@angular/router';
import { HomePage } from './shared/pages/home-page/home-page';
import { NotFoundPage } from './shared/pages/not-found-page/not-found-page';

export const routes: Routes = [
    {
        path: '',
        component: HomePage
    },
    {
        path: 'country',
        loadChildren: () => import('./country/country.routes')
    },
    {
        path: '**',
        component: NotFoundPage
    }
];
