import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Authservice } from '../../shared/services/authservice';

@Component({
  imports: [JsonPipe],
  selector: 'app-profile',
  styleUrl: './profile.scss',
  templateUrl: './profile.html',
})
export class Profile {
  readonly authService = inject(Authservice);
  currentUser = this.authService.currentUser;
}