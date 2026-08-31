import { Component } from "@angular/core";
import {
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  JsonPipe,
  LowerCasePipe,
  TitleCasePipe,
  UpperCasePipe,
} from "@angular/common";
import { HidePipe } from "../../../../shared/pipes/hide-pipe";
import { ImpureFilterPipe } from "../../../../shared/pipes/impure-filter.pipe";

@Component({
  selector: "app-pipes-component",
  // Surcharge la locale au niveau du composant (utiliser app.config.ts pour la configuration globale)
  // providers: [{ provide: LOCALE_ID, useValue: "fr-FR" }],
  imports: [
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    DecimalPipe,
    JsonPipe,
    CurrencyPipe,
    DatePipe,
    HidePipe,
    ImpureFilterPipe,
  ],
  templateUrl: "./pipes-component.html",
  styleUrl: "./pipes-component.scss",
})
export class PipesComponent {
  today = new Date();
  price = 50;
  name = "peter";
  password = "123456789";
  result = 1 / 3;

  // Exemple pour pipe impur : mutation d'un tableau sans changer sa référence
  fruits = ["Pomme", "Banane"];

  addFruit() {
    // .push() modifie le contenu du tableau mais PAS la référence mémoire
    // Un pipe pur n'actualiserait pas l'affichage. Un pipe impur se met à jour !
    this.fruits.push("Orange");
  }

  user = {
    local: {
      email: 'test@gmail.com'
    },
    city: {
      name: 'Paris',
    },
  };
}
