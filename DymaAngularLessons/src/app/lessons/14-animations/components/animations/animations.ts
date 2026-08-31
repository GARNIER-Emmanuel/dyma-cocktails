import { AnimationCallbackEvent, Component, ElementRef, signal, viewChild } from "@angular/core";

@Component({
  selector: "app-animations",
  imports: [],
  templateUrl: "./animations.html",
  styleUrl: "./animations.scss",
})
export class Animations {
  show = signal(false);
  users = signal(["jeanne", "mathieu", "mohamed"]);
  initialCount = this.users().length;
  el = viewChild<ElementRef<HTMLHeadingElement>>('el');

  ngOnInit() {
    this.el()?.nativeElement.addEventListener('animationend', () =>
      this.el()?.nativeElement.classList.remove('greenIn'));
  }

  toggleShow() {
    this.show.set(true);
  }

  toggleHide() {
    this.show.set(false);
  }

  animateEnterFn(event: AnimationCallbackEvent) {
    (event.target as HTMLInputElement)?.focus()
    setTimeout(() => event.animationComplete(), 1000)
  }

  animateLeaveFn(event: AnimationCallbackEvent) {
    setTimeout(() => event.animationComplete(), 1000)
  }

  addItem() {
    this.el()?.nativeElement.classList.add('greenIn');
    this.users.update(u => [...u, "tintin"]);
  }

}
