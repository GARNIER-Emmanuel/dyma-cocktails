import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  imports: [],
  template: `
  <h1 >Page introuvable !</h1>
  `,
  styles: `
  :host {
    flex: 1 1 auto;
    display: flex;
    justify-content: center;
    align-items:center;
  }`
})
export class NotFoundComponent {

}
