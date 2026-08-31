import { Component, effect, input, output, computed, signal } from '@angular/core';
import { TodoInterface } from '../../../../shared/interfaces';
import { Todo } from '../todo/todo';
import { TodoFilter } from '../todo-filter/todo-filter';

@Component({
  selector: 'app-todos-list',
  imports: [Todo, TodoFilter],
  templateUrl: './todos-list.html',
  styleUrl: './todos-list.css',
})
export class TodosList {
  filter = signal<string>('');
  todosList = input<TodoInterface[]>([]);
  nbFilteredTodosList = computed(() => this.filteredTodoList()?.length);
  updateTodo = output<TodoInterface>();
  selectTodo = output<string>();
  deleteTodo = output<string>();

  filteredTodoList = computed(() =>
    this.todosList().filter((t) => t.name.toLowerCase().includes(this.filter().toLowerCase())),
  );

  constructor() {
    effect(() => {
      console.log('----------------- Je suis dans le effect ----------------');
      console.log(this.todosList());
    });
  }
}
