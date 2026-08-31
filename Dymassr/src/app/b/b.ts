import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

@Component({
  imports: [],
  selector: 'app-b',
  styleUrl: './b.css',
  templateUrl: './b.html',
})
export class B {
  meta = inject(Meta);

  constructor() {
    this.meta.updateTag({
      property: 'og:title',
      content: 'Page B - c\'est ici la page pour B',
    });
  }
}
