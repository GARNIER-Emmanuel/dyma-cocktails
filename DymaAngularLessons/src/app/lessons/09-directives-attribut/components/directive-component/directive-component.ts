import { Component } from "@angular/core";
import { Input } from "../../../../shared/directives/input";

@Component({
  selector: "app-directive-component",
  imports: [Input],
  templateUrl: "./directive-component.html",
  styleUrl: "./directive-component.scss",
})
export class DirectiveComponent { }
