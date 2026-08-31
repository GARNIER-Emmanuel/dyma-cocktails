import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ComponentTests } from "./component-tests";

describe("ComponentTests", () => {
  let component: ComponentTests;
  let fixture: ComponentFixture<ComponentTests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentTests],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentTests);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("1 + 1 should equal 2", () => {
    //Arrange
    const a = 1;
    const b = 1;
    //Act
    const result = a + b;
    //Assert
    expect(result).toEqual(2);
  });

  it("1 + 2 should equal 3", () => {
    //Arrange
    const a = 1;
    const b = 2;
    //Act
    const result = a + b;
    //Assert
    expect(result).toEqual(3);
  });
});
