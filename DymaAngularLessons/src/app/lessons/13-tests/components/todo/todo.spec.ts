import { ComponentFixture, TestBed } from "@angular/core/testing";

import { Todo } from "./todo";
import { ComponentRef } from "@angular/core";

describe("Todo", () => {
  let component: Todo;
  let fixture: ComponentFixture<Todo>;
  // Référence Angular du composant (utile pour manipuler les inputs via setInput)
  let componentRef: ComponentRef<Todo>;
  // Élément racine du DOM rendu par le composant
  let nativeElement: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Todo],
    }).compileComponents();

    fixture = TestBed.createComponent(Todo);
    // Instance TypeScript de la classe Todo
    component = fixture.componentInstance;
    // Récupération de la référence du composant
    componentRef = fixture.componentRef;
    // Récupération du nœud HTML DOM natif
    nativeElement = fixture.nativeElement;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("it should display hello world", () => {
    // 1. Définit la valeur de l'input 'todoContent'
    componentRef.setInput('todoContent', 'hello world');
    // 2. Met à jour le DOM avec la nouvelle valeur
    fixture.detectChanges();
    // 3. Récupère l'élément <li> dans le template
    const li = nativeElement.querySelector('li');
    // 4. Vérifie que le texte affiché correspond bien à l'input
    expect(li?.textContent).toBe('hello world');
  });

  it("it should display hello world 2", () => {
    // 1. Définit la valeur de l'input
    componentRef.setInput('todoContent', 'hello world 2');
    fixture.detectChanges();

    const li = nativeElement.querySelector('li');
    let emitValue: string | undefined;

    // 2. Écoute l'output emitToggle pour récupérer la valeur émise
    component.emitToggle.subscribe((v) => {
      emitValue = v;
    });

    // 3. Simule le clic utilisateur sur l'élément <li>
    li?.click();
    fixture.detectChanges();

    // 4. Vérifie que l'event a bien été émis avec la bonne valeur
    expect(emitValue).toBe('hello world 2');
  });
});
