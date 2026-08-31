import { Directive, TemplateRef, ViewContainerRef, effect, inject, input } from "@angular/core";

@Directive({
  selector: "[appInput]",
})
export class InputDirectivesStructurelle {
  templateRef = inject(TemplateRef);
  viewComtainerRef = inject(ViewContainerRef);
  appInput = input<boolean>();

  show$ = effect(() => {
    if (this.appInput()) {
      this.viewComtainerRef.createEmbeddedView(this.templateRef, {
        $hello: 'world',
      });
    } else {
      this.viewComtainerRef.clear();
    }

  })
  // constructor() {
  //   console.log(this.templateRef);
  //   console.log(this.viewComtainerRef);
  //   this.viewComtainerRef.createEmbeddedView(this.templateRef, {
  //     $hello: 'world',
  //   });
  // }



}
