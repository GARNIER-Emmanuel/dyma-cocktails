import { httpResource } from '@angular/common/http';
import { Component, input, output } from '@angular/core';
import { Cocktail } from '@app/shared/interfaces';
import { BASE_URL } from '@app/shared/services/cocktails.service';

@Component({
  selector: 'app-cocktail-details',
  imports: [],
  template: `
  @let c = cocktail();
    <div class="bg-primary">
      <img class="mb-20" [src]="c.imageUrl" />
    </div>
    <h3 class="mb-20">{{ c.name }}</h3>
    <p class="mb-20">{{ c.description }}</p>
    <ul class="mb-20">
      @for (ingredient of c.ingredients; track $index){
        <li>{{ingredient}}</li>
      }
    </ul>
    <div class="flex">
      <button (click)="addIngredients.emit(c.ingredients)" class="btn btn-primary">Ajouter le cocktail au panier</button>
      <span class="flex-auto"></span>

      @if (isLiked()){
      <button class="btn btn-primary" (click)="unlikecocktail.emit(c._id)">Unlike</button>
      }@else {
      <button class="btn btn-outline-primary" (click)="likecocktail.emit(c._id)">Like</button>
      }
    </div>

  `,
  styles: `
    :host {
      display:flex;
      flex-direction:column
    }
    img{
      width: 100%;
      height: 300px;
      object-fit: cover;
    }
    ul{
      list-style: disc;
      padding-left: 20px;
      font-size: 14px;
      font-weight: 500;
    }
  `,
})
export class CocktailDetails {
  cocktail = input.required<Cocktail>()
  // Alternative : récupération directe du cocktail par son ID via httpResource
  // cocktailId = input<string | null>(null);
  // cocktailResource = httpResource<Cocktail | undefined>(() => {
  //   const id = this.cocktailId();
  //   return id ? `${BASE_URL}/${id}` : undefined;
  // });

  isLiked = input.required<boolean>()
  likecocktail = output<string>();
  unlikecocktail = output<string>();
  addIngredients = output<string[]>();

}
