import { Component, input } from "@angular/core";

@Component({
  selector: "app-user",
  imports: [],
  templateUrl: "./user.html",
  styleUrl: "./user.scss",
})
export class User {
  id = input.required<string>()
  age = input.required<number>()


  canDeactivate() {
    return false;
  }
}
