import { Pipe, PipeTransform } from "@angular/core";

// pure: false rend ce pipe IMPUR :
// Angular ré-exécute transform() à CHAQUE détection de changement,
// même si la référence du tableau ne change pas (ex: lors d'un .push()).
@Pipe({
  name: "impureFilter",
  pure: false,
})
export class ImpureFilterPipe implements PipeTransform {
  transform(items: string[]): string {
    return items.join(" - ");
  }
}
