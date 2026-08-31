import { Component, inject } from "@angular/core";
import { RouterLink, RouterOutlet, RouterLinkActive, Router } from "@angular/router";



@Component({
  selector: "app-component",
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: "./app-component.html",
  styleUrl: "./app-component.scss",
})
export class AppComponent {
  private router = inject(Router);

  navigateToUsers() {
    // navigate() : prend un tableau de segments/paramètres (gère les chemins relatifs et dynamiques ex: ['users', id])
    this.router.navigate(['/users'], {
      // queryParams : s'ajoute après le ? dans l'URL (permet de passer des paramètres optionnels)
      queryParams: {
        id: '1',
        name: 'john',
      },
      // fragement : s'ajoute après le # dans l'URL (permet de cibler une section spécifique d'une page)
      fragment: 'frag',
    });
    // navigateByUrl() : prend une URL brute complète sous forme de string (toujours absolue)
    // this.router.navigateByUrl('users');
  }

}
