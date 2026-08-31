import { Component, signal, inject, computed } from '@angular/core';
import { TodoForm } from './components/todo-form/todo-form';
import { TodosList } from './components/todos-list/todos-list';
import { TodoFormInterface, TodoInterface } from '../../shared/interfaces';
import { TodosService } from '../../shared/services/todos.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-todo-container',
  imports: [TodoForm, TodosList, JsonPipe],
  templateUrl: './todo-container.html',
  styleUrl: './todo-container.css',
})
export class TodoContainer {
  todosService = inject(TodosService);
  todosList = computed(() => this.todosService.todosResource.value() || []);
  todosIsLoading = this.todosService.todosResource.isLoading;
  selectedTodo = this.todosService.selectedTodoResource.value;
  // Hook de cycle de vie exécuté à l'initialisation du composant :
  // Récupère la liste des todos depuis l'API distante et met à jour le Signal todosList avec les données reçues.
  // async ngOnInit() {
  //   const list = await (await fetch('https://restapi.fr/api/atodos')).json();
  //   this.todosList.set(list);
  // }


  addTodo(todo: TodoFormInterface) {
    this.todosService.addTodo(todo);
  }

  selectTodo(todoId: string) {
    this.todosService.selectTodo(todoId);
  }

  // Inverse le statut 'done' d'une todo locale via la mise à jour du Signal (version précédente sans API)
  updateTodo(todo: TodoInterface) {
    this.todosService.updateTodo(todo);
    // this.todosList.update((todos) =>
    //   todos.map((todo) => {
    //     if (todo._id === todoId) {
    //       return {
    //         ...todo,
    //         done: !todo.done,
    //       };
    //     } else {
    //       return todo;
    //     }
    //   }),
    // );
  }

  deleteTodo(todoId: string) {
    this.todosService.deleteTodo(todoId);
  }

}
