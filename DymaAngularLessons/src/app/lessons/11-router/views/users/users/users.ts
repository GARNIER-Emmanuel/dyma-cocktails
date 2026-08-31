import { Component, computed, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";

@Component({
  selector: "app-users",
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: "./users.html",
  styleUrl: "./users.scss",
})
export class Users {
  activatedRoute = inject(ActivatedRoute);
  data = toSignal(this.activatedRoute.data)
  answer = computed(() => this.data()?.['answer']);

  users = [
    {
      id: 1,
      name: "John",
      age: 25,
    },
    {
      id: 2,
      name: "Doe",
      age: 30,
    },
    {
      id: 3,
      name: "John Doe",
      age: 45,
    },
  ]


}
