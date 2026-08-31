import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CocktailsService } from '@app/shared/services/cocktails.service';

@Component({
  selector: 'app-admin-cocktails-list',
  imports: [RouterLink],
  template: `
  <h2 class="mb-20">Liste des cocktails</h2>
    <ul>
    @for (cocktail of cocktails(); track cocktail._id){
      <li class="flex gap-12 card align-items-center mb-10">
        <span class="flex-auto">{{cocktail.name}} </span>
        <button [routerLink]="['..', cocktail._id, 'edit']" class="btn btn-primary">Modifier</button>
        <button (click)="deleteCocktail(cocktail._id)" class="btn btn-danger">Supprimer</button>
      </li>
    }@empty{
      <p>Aucun Cocktails pour le moment</p>
    }
    </ul>
  `,
  host: { class: 'card' },
  styles: `
    .card {
      padding: 8px;
    }
  `
})
export class AdminCocktailsListComponent {
  cocktailsService = inject(CocktailsService)
  cocktails = computed(() => this.cocktailsService.cocktailsRessource.value() || [])

  deleteCocktail(cocktailId: string) {
    this.cocktailsService.deleteCocktail(cocktailId);
  }
}
