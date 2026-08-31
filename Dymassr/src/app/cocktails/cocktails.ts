import { isPlatformServer } from '@angular/common';
import { Component, inject, PendingTasks, PLATFORM_ID } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-cocktails',
  styleUrl: './cocktails.css',
  templateUrl: './cocktails.html',
})
export class Cocktails {
  platformId = inject(PLATFORM_ID);
  cocktailId = toSignal(inject(ActivatedRoute).params)()!['cocktailId'];
  title = inject(Title);
  pendingTasks = inject(PendingTasks);

  constructor() {
    this.title.setTitle('Cocktail ' + this.cocktailId);
    if (isPlatformServer(this.platformId)) {
      console.log('Hello');
      this.loadCocktailServer();
    }
  }


  async loadCocktailServer() {
    const task = this.pendingTasks.add();
    const cocktail = await (await fetch('https://restapi.fr/api/acocktails/' + this.cocktailId)
    ).json();

    this.title.setTitle(`cocktail : ${cocktail.name}`);
    task();
  }
}
