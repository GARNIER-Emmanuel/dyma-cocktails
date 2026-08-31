import { Component, computed, inject, input } from "@angular/core";
import { UserService } from "../../../../shared/services/user.service";

@Component({
  selector: "app-user",
  imports: [],
  templateUrl: "./user.html",
  styleUrl: "./user.scss",
})
export class User {
  titleContain = input<string>("Liste des users");

  userService = inject(UserService);
  users = computed(() => this.userService.usersResource.value());
}
