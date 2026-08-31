import { Component, signal } from "@angular/core";
import { InputDirectivesStructurelle } from "../../../../shared/directives/input-directives-structurelle";

@Component({
  selector: "app-directives-component",
  imports: [InputDirectivesStructurelle],
  templateUrl: "./directives-component.html",
  styleUrl: "./directives-component.scss",
})
export class DirectivesComponent {
  toggle = signal(false);

  toggleTurn() {
    this.toggle.update(c => !c)
    console.log(this.toggle())
  }
}
