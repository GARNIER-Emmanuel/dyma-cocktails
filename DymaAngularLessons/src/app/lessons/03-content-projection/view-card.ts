import { Component } from '@angular/core';
import { Card } from './components/card/card';

@Component({
  selector: 'app-view-card',
  imports: [Card],
  templateUrl: './view-card.html',
  styleUrl: './view-card.scss',
})
export class ViewCard {}
