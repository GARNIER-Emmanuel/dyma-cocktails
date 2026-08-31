import { Routes } from "@angular/router";
import { NotFoundComponent } from "./views/not-found.component";
import { Cocktails } from "./views/cocktails/cocktails";

export const routes: Routes = [
    // {
    //     path: 'cocktails',
    //     loadComponent: () =>
    //         import('./views/cocktails/cocktails').then(m => m.Cocktails)
    // },
    {
        path: 'cocktails',
        component: Cocktails,
    },
    {
        path: 'cart',
        loadComponent: async () => (await import('./views/cart/cart.component')).CartComponent,
    },
    {
        path: 'admin',
        loadChildren: async () => (await import('./views/admin/admin.routes')).routes,
    },
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'cocktails'
    },
    {
        path: '**',
        component: NotFoundComponent
    }
]