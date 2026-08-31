import { computed, Directive, ElementRef, inject, signal, input, effect } from "@angular/core";

@Directive({
  selector: "[appInput]",
  host: {
    // '[style.color]': 'getColor()',
    // '[style.color]': "'blue'"

    '[style.color]': 'color()',
    // '(keydown)': 'keydown($event)',
    '(window:keydown)': 'keydown($event)',
  }
})
export class Input {
  myhost = inject(ElementRef<HTMLInputElement>);
  // color = signal<string>('purple');
  color = computed(() => this.colors[this.colorIndex()]);
  colorIndex = signal(0);
  colors = ['red', 'blue', 'green', 'yellow', 'grey', 'black'];
  appInput = input<string>();
  hello = input<boolean>();

  constructor() {
    console.log('in directive');
    console.log(this.myhost);
    // this.myhost.nativeElement.style.color = "green";
    effect(() => {
      console.log(this.appInput());
      console.log(this.hello());
    })
  }

  getColor() {
    return 'orange'
  }

  keydown(event: KeyboardEvent) {
    console.log(event);
    this.colorIndex.update(i => ++i % 4);
    // this.color.set(this.colors[this.colorIndex()]);
  }
}
