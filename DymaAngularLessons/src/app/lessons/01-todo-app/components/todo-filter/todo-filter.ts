import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-filter',
  imports: [FormsModule],
  templateUrl: './todo-filter.html',
  styleUrl: './todo-filter.css',
})
export class TodoFilter {
  filter = model<string>('');
}
