import { Component, signal } from '@angular/core';

import { Animations } from './lessons/14-animations/components/animations/animations';

@Component({
  selector: 'app-root',
  imports: [Animations],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('dymacourse');
}
