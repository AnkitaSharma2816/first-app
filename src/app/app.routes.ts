import { Routes } from '@angular/router';
import { Details } from './details/details';
import { Home } from './home/home';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        pathMatch: 'full'
    },
    {
        path: 'details/:id',
        component: Details
    }
]
export default routes;

