import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Dymai18n');
  today = new Date();

  apple = signal(0);
  gender = signal('homme');

  getTitle() {
    return $localize`Je suis un titre`;
  }

}
