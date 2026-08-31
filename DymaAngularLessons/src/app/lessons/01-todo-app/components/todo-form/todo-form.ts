import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoFormInterface } from '../../../../shared/interfaces';

@Component({
  selector: 'app-todo-form',
  // Importation de FormsModule pour autoriser l'utilisation de [(ngModel)] dans le formulaire HTML
  imports: [FormsModule],

  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css',
})
export class TodoForm {
  todoName: string = '';
  addTodo = output<TodoFormInterface>();

  addTodoInput() {
    if (this.todoName) {
      const newTodo: TodoFormInterface = {
        name: this.todoName,
        done: false
      };
      this.todoName = '';
      this.addTodo.emit(newTodo);
    }
  }
}

