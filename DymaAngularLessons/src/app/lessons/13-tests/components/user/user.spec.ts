import { ComponentFixture, TestBed } from "@angular/core/testing";

import { User } from "./user";
import { ComponentRef } from "@angular/core";
import { UserService } from "../../../../shared/services/user.service";

describe("User", () => {
  let component: User;
  let fixture: ComponentFixture<User>;
  let componentRef: ComponentRef<User>;
  let nativeElement: HTMLElement;

  // Variable stockant la fonction espion/mock Vitest pour simuler la ressource
  let mockValue: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    // 1. Crée un mock qui renvoie une liste factice d'utilisateurs
    mockValue = vi.fn().mockReturnValue([{ name: 'Louis' }]);

    await TestBed.configureTestingModule({
      providers: [{
        // 2. Remplace le vrai UserService par un faux objet (mock)
        provide: UserService,
        useValue: {
          // Simule la structure 'usersResource.value()' utilisée dans le composant
          usersResource: {
            value: mockValue,
          }
        }
      }],
      imports: [User],
    }).compileComponents();

    fixture = TestBed.createComponent(User);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    nativeElement = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should display the title 'Hello, Test'", () => {
    //Arrange
    componentRef.setInput('titleContain', 'Test');
    fixture.detectChanges();

    //Act
    const h1 = nativeElement.querySelector('h1');
    //Assert
    expect(h1?.textContent).toBe('Hello, Test');
  });

  it("should service mock name Louis", () => {
    //Arrange
    //Act
    //Assert
    expect(component.users()).toEqual([{ name: 'Louis' }]);
    expect(nativeElement.querySelector('li')?.textContent).toBe('Louis');
  });

});
