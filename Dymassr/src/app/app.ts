import { NgOptimizedImage } from '@angular/common';
import { afterEveryRender, afterNextRender, Component, signal, viewChild } from '@angular/core';
import { A } from './a/a';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [
    // NgOptimizedImage, 
    // A,
    RouterOutlet,
    RouterLink,

  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dymassr');
  ref = viewChild('test');

  constructor() {
    afterNextRender(() => {
      localStorage.setItem('Bruce', 'Wayne')
      console.log(this.ref());

    })


    afterEveryRender(() => {
    })
  }
}
