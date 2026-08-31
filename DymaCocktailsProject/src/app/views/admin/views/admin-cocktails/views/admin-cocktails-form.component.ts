import { Component, inject, input, linkedSignal, signal } from '@angular/core';
import { Cocktail, CocktailForm } from '@app/shared/interfaces';
import { form, required, schema, FormRoot, FormField, applyEach } from '@angular/forms/signals';
import { BASE_URL, CocktailsService } from '@app/shared/services/cocktails.service';
import { Router } from '@angular/router';
import { Cocktails } from '@app/views/cocktails/cocktails';
import { httpResource } from '@angular/common/http';

@Component({
  selector: 'app-admin-cocktails-form',
  host: { class: 'card' },
  styles: `
    .card {
      padding: 8px;
    }`
  ,
  imports: [FormRoot, FormField],
  template: `
      @if (cocktailId()){
        <h3 class="mb-20">Modification d'un cocktail</h3>
      }@else {
        <h3 class="mb-20">Creation d'un cocktail</h3>
      }

    <form [formRoot]="cocktailForm">
      <div class="flex flex-col gap-12 mb-10">
        <label for="name">Nom</label>
        <input type="text" id="name" [formField]="cocktailForm.name"/>
        @let name = cocktailForm.name();
        @if (name.touched()){
          @for (error of name.errors(); track error){
            <p class="error">{{error.message}}</p>
          }
        }
      </div>

      <div class="flex flex-col gap-12 mb-10">
        <label for="description">Description</label>
        <textarea type="text" id="description" rows="3" [formField]="cocktailForm.description"></textarea>
        @let description = cocktailForm.description();
        @if (description.touched()){
          @for (error of description.errors(); track error){
            <p class="error">{{error.message}}</p>
          }
        }
      </div>

      <div class="flex flex-col gap-12 mb-10">
        <label for="imageUrl">Image Url</label>
        <input type="text" id="imageUrl" [formField]="cocktailForm.imageUrl"/>
        @let imageUrl = cocktailForm.imageUrl();
        @if (imageUrl.touched()){
          @for (error of imageUrl.errors(); track error){
            <p class="error">{{error.message}}</p>
          }
        }
      </div>

      <div class="flex flex-col gap-12 mb-10">
        <div class="flex align-items-center mb-20">
          <label class="flex-auto">Ingredients</label>
          <button class="btn btn-primary" type="button" (click)="addIngredient()" >Ajouter</button>
        </div>
        <ul class="mb-20 flex flex-col gap-12">
          @for (ingredient of cocktailForm.ingredients; track $index){
            <li class="flex align-items-center gap-12">
              <input type="text" class="flex-auto" [formField]="ingredient">
              <button class="btn btn-danger" type="button" (click)="deleteIngredient($index)"> Supprimer</button>
            </li>
            @if (ingredient().touched()){
              @for (error of ingredient().errors(); track error){
                <p class="error">{{error.message}}</p>
              }
            }
          }
        </ul>
      </div>
    <button [disabled]="cocktailForm().submitting()" [class.disabled]="cocktailForm().invalid() || cocktailForm().submitting()" class="btn btn-primary">Sauvegarder</button>
    </form>
  `
})
export class AdminCocktailsFormComponent {
  private cocktailService = inject(CocktailsService);
  private router = inject(Router);

  cocktailId = input<string | null>();
  cocktailResource = httpResource<Cocktail | undefined>(() => {
    const id = this.cocktailId();
    return id ? `${BASE_URL}/${id}` : undefined;
  });

  cocktailModel = linkedSignal<Cocktail | undefined, CocktailForm>({
    source: () => {
      return this.cocktailResource.hasValue()
        ? this.cocktailResource.value()
        : undefined;
    },
    computation: (cocktail) => {
      if (cocktail) {
        return {
          imageUrl: cocktail.imageUrl,
          name: cocktail.name,
          description: cocktail.description,
          ingredients: [...cocktail.ingredients]
        };
      } else {
        return {
          imageUrl: '',
          name: '',
          description: '',
          ingredients: []
        };
      }
    },

  })

  cocktailForm = form(this.cocktailModel,
    (schemaPath) => {
      required(schemaPath.name, {
        message: 'Le nom du cocktail est obligatoire'
      });
      required(schemaPath.description, {
        message: 'La description du cocktail est obligatoire'
      });
      required(schemaPath.imageUrl, {
        message: 'L\'URL de l\'image est obligatoire'
      });
      applyEach(schemaPath.ingredients, (schemaPathIngredient) => {
        required(schemaPathIngredient, {
          message: 'L ingredient est obligatoire'
        });
      });
    }, {
    submission: {
      action: async (field) => {
        console.log('submit !');
        // Récupère l'état actuel et les valeurs des champs du formulaire sous forme d'objet
        const cocktailFormValue = field().value();
        const cocktailId = this.cocktailId();
        if (cocktailId) {
          await this.cocktailService.editCocktail(cocktailId, cocktailFormValue);
        } else {
          await this.cocktailService.createCocktail(cocktailFormValue);
        }
        // Envoie les données à l'API via le service pour persister le nouveau cocktail
        this.router.navigate(['/admin', 'cocktails'])
      },
      onInvalid() {
        return {
          kind: 'ServerOffline',
          message: 'Un problème est survenu',
        }
      }
    }
  }
  )

  addIngredient() {
    this.cocktailForm.ingredients().value.update((ingredients) => [...ingredients, '']);
  }

  deleteIngredient(index: number) {
    this.cocktailForm.ingredients().value.update((ingredients) => ingredients.filter((_, Iindex) => Iindex !== index));
  }
}
