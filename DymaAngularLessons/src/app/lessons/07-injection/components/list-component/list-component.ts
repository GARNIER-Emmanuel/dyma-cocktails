import { Component, inject } from "@angular/core";
import { Chose } from "../../shared/services/chose";

@Component({
  selector: "app-list-component",
  imports: [],
  templateUrl: "./list-component.html",
  styleUrl: "./list-component.scss",
})
export class ListComponent {
  choseService = inject(Chose);

  choses = this.choseService.choses;

  remove(index: number) {
    this.choseService.remove(index);
  }
}
