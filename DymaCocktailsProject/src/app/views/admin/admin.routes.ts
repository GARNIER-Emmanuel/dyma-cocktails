import { Routes } from "@angular/router";
import { AdminComponent } from "./admin.component";
import { AdminUserComponent } from "./views/admin-users/admin-user.component";
export const routes: Routes = [
    {
        path: '',
        component: AdminComponent,
        children: [
            {
                path: 'users',
                component: AdminUserComponent,
            },
            {
                path: 'cocktails',
                loadChildren: async () => (await import('./views/admin-cocktails/admin-cocktails.routes')).routes
            },
            {
                path: '',
                redirectTo: 'cocktails',
                pathMatch: 'full',
            }
        ]
    }
]