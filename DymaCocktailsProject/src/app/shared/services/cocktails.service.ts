import { Injectable, resource } from '@angular/core';
import { Cocktail, CocktailForm } from '../interfaces';


export const BASE_URL = 'https://restapi.fr/api/acocktails';


@Injectable({
  providedIn: 'root'
})
export class CocktailsService {

  cocktailsRessource = resource({
    loader: async (): Promise<Cocktail[]> => (await fetch(BASE_URL)).json(),
  });

  async deleteCocktail(cocktailId: string) {
    await fetch(`${BASE_URL}/${cocktailId}`, {
      method: 'DELETE',
    });
    this.cocktailsRessource.reload();
  }

  async createCocktail(cocktailForm: CocktailForm) {
    const response = await fetch(`${BASE_URL}?delay=2`, {
      method: 'POST',
      body: JSON.stringify(cocktailForm),
      headers: {
        'Content-Type': 'application/json'
      }
    })
    const body = await response.json();
    if (!response.ok) {
      throw new Error(body);
    }
    this.cocktailsRessource.reload();
    return body;
  }

  async editCocktail(cocktailId: string, cocktailForm: CocktailForm) {
    const response = await fetch(`${BASE_URL}/${cocktailId}`, {
      method: 'PATCH',
      body: JSON.stringify(cocktailForm),
      headers: {
        'Content-Type': 'application/json'
      }
    })
    const body = await response.json();
    if (!response.ok) {
      throw new Error(body);
    }
    this.cocktailsRessource.reload();
    return body;
  }

}
