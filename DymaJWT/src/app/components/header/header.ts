import { Component, effect, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Authservice } from '../../shared/services/authservice';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  readonly authService = inject(Authservice);
  isLoggedin = this.authService.isLoggedin;


  public logout() {
    this.authService.logout();
  }


  constructor() {
    effect(() => {
      console.log(this.isLoggedin());
    })
  }


}
