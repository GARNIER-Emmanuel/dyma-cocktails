import { Component, input, output } from '@angular/core';
import { TodoInterface } from '../../../../shared/interfaces';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {
  todo = input.required<TodoInterface>();
  updateTodo = output<TodoInterface>();
  selectTodo = output<string>();
  deleteTodo = output<string>();
  toggleTodo() {
    this.updateTodo.emit({ ...this.todo(), done: !this.todo().done });
  }


}
