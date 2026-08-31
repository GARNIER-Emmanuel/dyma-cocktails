import { Component, input, output } from "@angular/core";

@Component({
  selector: "app-todo",
  imports: [],
  templateUrl: "./todo.html",
  styleUrl: "./todo.scss",
})
export class Todo {
  // Signal d'entrée recevant le texte du todo depuis le parent
  todoContent = input<string>();
  // Événement de sortie émis vers le parent
  emitToggle = output<string>();

  // Déclenché au clic : émet le contenu actuel du todo au parent
  toggleTodo() {
    this.emitToggle.emit(this.todoContent()!);
  }
}
