import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  likedCocktailIds = signal<string[]>([]);
  ingredients = signal<string[]>([]);

  likeCocktail(cocktailId: string) {
    this.likedCocktailIds.update(likeCocktails =>
      [...likeCocktails, cocktailId]);
  }
  unlikeCocktail(cocktailId: string) {
    this.likedCocktailIds.update(likeCocktails =>
      likeCocktails.filter(id => id !== cocktailId));
  }

  addIngredients(ingredient: string[]) {
    this.ingredients.update(i => [...i, ...ingredient])
  }
}
