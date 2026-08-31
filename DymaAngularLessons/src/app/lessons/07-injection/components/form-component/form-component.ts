import { Component, inject } from "@angular/core";
import { Chose } from "../../shared/services/chose";
import { FormsModule } from "@angular/forms";


@Component({
  selector: "app-form-component",
  imports: [FormsModule],
  templateUrl: "./form-component.html",
  styleUrl: "./form-component.scss",
})
export class FormComponent {
  chose = '';
  chosesService = inject(Chose);

  add() {
    this.chosesService.add(this.chose)
  }
}
