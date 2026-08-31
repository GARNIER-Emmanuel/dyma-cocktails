import { Routes } from "@angular/router";
import { formProtectionGuard } from "../../../../shared/guards/form-protection-guard";

export const routes: Routes = [
    {
        path: ':id/:age',
        // Empêche ou confirme la sortie de la page (ex: avertir si un formulaire n'a pas été sauvegardé)
        // canDeactivate: [formProtectionGuard],
        loadComponent: async () => (await import('./views/user/user')).User
    }
];