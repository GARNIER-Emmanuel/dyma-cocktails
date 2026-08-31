import { Component, inject, signal, ViewContainerRef } from "@angular/core";
import { HomeComponent } from "./components/home-component/home-component";
import { LoginComponent } from "./components/login-component/login-component";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-dynamic",
  imports: [CommonModule],
  templateUrl: "./dynamic.html",
  styleUrl: "./dynamic.scss",
})
export class Dynamic {
  // Signal stockant le nom du composant actif ('home' ou 'login')
  componentName = signal<'home' | 'login'>('home');

  // Alterne entre 'home' et 'login'
  selectComponent() {
    if (this.componentName() === 'home') {
      this.componentName.set('login');
    } else {
      this.componentName.set('home');
    }
  }

  // Retourne la classe du composant à afficher avec [ngComponentOutlet]
  getComponent() {
    return this.componentName() === "home" ? HomeComponent : LoginComponent;
  }

  // Conteneur pour insérer dynamiquement des composants via le DOM
  viewContainerRef = inject(ViewContainerRef);

  // Instancie et insère le composant directement dans la vue
  loadNewComponent() {
    this.componentName() === "home"
      ? this.viewContainerRef.createComponent(HomeComponent)
      : this.viewContainerRef.createComponent(LoginComponent);
  }

  // Exemple d'import dynamique (lazy loading manuel)
  // async loadNewComponent() {
  //   const HomeComponent = (await import("./components/home-component/home-component")).HomeComponent;
  //   const LoginComponent = (await import("./components/login-component/login-component")).LoginComponent;
  //   this.componentName() === "home" ? this.viewContainerRef.createComponent(HomeComponent) : this.viewContainerRef.createComponent(LoginComponent)
  // }
}
