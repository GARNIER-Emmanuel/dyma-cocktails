import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "square",
})
export class SquarePipe implements PipeTransform {
  transform(value: number): number {
    return value * value;
  }

  divise(value: number): number {
    return value / 2;
  }
}
