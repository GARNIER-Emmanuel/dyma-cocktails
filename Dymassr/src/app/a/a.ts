import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

@Component({
  imports: [],
  selector: 'app-a',
  styleUrl: './a.css',
  templateUrl: './a.html',
})
export class A {
  meta = inject(Meta);

  constructor() {
    // Le service `Meta` permet de manipuler toutes les balises <meta> du <head> :
    // - Open Graph (og:title, og:description, og:image pour Facebook, LinkedIn, Discord...)
    // - Twitter Card (twitter:card, twitter:image...)
    // - SEO standard (description, robots, keywords...)
    //
    // Différence avec `title` dans les routes :
    // - `title` de la route modifie UNIQUEMENT la balise `<title>` (l'onglet du navigateur).
    // - `Meta` modifie les balises `<meta>` lues par les robots et réseaux sociaux.
    // - En SSR, ces balises sont injectées dans le HTML initial pour que les scrapers les lisent sans exécuter de JS.
    this.meta.updateTag({
      property: 'og:title',
      content: 'Page A - c\'est ici la page pour A',
    });
  }
}
