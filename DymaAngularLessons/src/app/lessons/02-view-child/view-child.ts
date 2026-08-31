import { Component, effect, ElementRef, signal, viewChild, viewChildren } from '@angular/core';

@Component({
  selector: 'app-view-child',
  imports: [],
  templateUrl: './view-child.html',
  styleUrl: './view-child.scss',
})
export class ViewChild {
  myinput = viewChild<ElementRef<HTMLInputElement>>('myinput');
  lis = viewChildren<ElementRef<HTMLLIElement>>('li');

  fruits = signal(['fraise', 'pomme']);

  addFruit() {
    const fruit = this.myinput()?.nativeElement?.value;
    if (fruit) this.fruits.update((fruits) => [...fruits, fruit]);
  }

  constructor() {
    effect(() => {
      console.log(this.myinput());
      console.log(this.lis());
    });
  }
}
