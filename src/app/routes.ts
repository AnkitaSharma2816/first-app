import { Routes } from "@angular/router";
import { Home } from "./home/home";
import { Details } from "./details/details";

const routeConfig: Routes = [
    {
        path: '',
        component: Home,
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'details/:id',
        component: Details
    }
]
export default routeConfig;