import { Routes } from "@angular/router";
import { Homepage } from "./views/homepage/homepage";
import { Users } from "./views/users/users/users";
import { NotFoundComponent } from "./views/not-found-component/not-found-component";
import { authGuard } from "../../shared/guards/auth-guard";
import { Forbidden } from "./views/users/views/forbidden/forbidden";
import { answerResolver } from "../../shared/guards/answer-resolver";

// Ordre important : du plus spécifique au plus général (le 1er match gagne)
export const routes: Routes = [
    {
        path: 'users',
        // protège la route 'users'
        // canActivate: [authGuard],
        // Protège les routes enfants
        // canActivateChild: [authGuard],
        // Lazy loading : chargé à la demande (téléchargé uniquement si l'utilisateur visite la route)
        loadComponent: async () =>
            (await import('./views/users/users/users')).Users,
        // avec lazy loading, il faut aussi charger les routes enfants.
        loadChildren: async () =>
            (await import('./views/users/users.routes')).routes,
        // Child routes : routes enfants (enfants de 'users') - ici l'enfant est défini dans le module
        // children: [
        //     {
        //         path: ':id/:age',
        //         loadComponent: async () => (await import('./views/users/views/user/user')).User
        //     }
        // ]
        // Eager loading : chargé immédiatement au démarrage (inclus dans le bundle principal)
        // component: Users
        // pathMatch: 'full'   -> correspond à l'URL exacte et entière (obligatoire sur redirect vers path '')
        // pathMatch: 'prefix' -> (par défaut) correspond dès que l'URL commence par ce segment (ex: 'users' matche 'users/123')
        resolve: {
            answer: answerResolver,
        },
    },
    // {
    //     path: 'users/:id/:age',
    //     loadComponent: async () => (await import('./components/user/user')).User
    // },
    // //attention à l'ordre des routes : plus spécifique avant plus général.
    // //sinon 'users/:id' matcherait 'users/:id/:age' et 'users/:id/:age' ne serait jamais atteint.
    // {
    //     path: 'users/:id',
    //     loadComponent: async () => (await import('./components/user/user')).User
    // },
    {
        path: 'toto',
        redirectTo: 'users',
    },
    {
        path: '',
        component: Homepage,
        title: 'Homepage'
    },
    {
        path: 'forbidden',
        component: Forbidden,
    },
    {
        path: '**',
        component: NotFoundComponent
    },
];