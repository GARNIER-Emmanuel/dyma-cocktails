# Dyma Angular — Leçons et Exercices Pratiques

Ce projet rassemble l'ensemble des leçons fondamentales et avancées du cours Angular de Dyma. Chaque module aborde un concept clé de manière isolée et concrète.

---

## 📚 Sommaire des leçons

### 1. [01-todo-app](./src/app/lessons/01-todo-app) — Gestion d'état & Composants
- **Objectif :** Créer une application Todo interactive.
- **Concepts :** Signaux (`signal`), template control flow (`@for`, `@if`), gestion des événements `(click)` et `(keydown)`.
- **Exemple clé :** [`todo.ts`](./src/app/lessons/01-todo-app/todo.ts)

### 2. [02-view-child](./src/app/lessons/02-view-child) — Manipulation du DOM et Requêtes de Vue
- **Objectif :** Accéder directement aux éléments du template ou aux composants enfants.
- **Concepts :** `@ViewChild`, requêtes réactives modernes avec `viewChild()`.
- **Exemple clé :** [`view-child.ts`](./src/app/lessons/02-view-child/view-child.ts)

### 3. [03-content-projection](./src/app/lessons/03-content-projection) — Projection de Contenu (`ng-content`)
- **Objectif :** Créer des composants conteneurs réutilisables en injectant du HTML depuis le parent.
- **Concepts :** Projection simple, projection multi-slots avec sélecteurs (`select="[slot]"`).
- **Exemple clé :** [`content-projection.ts`](./src/app/lessons/03-content-projection/content-projection.ts)

### 4. [04-parent-child-demo](./src/app/lessons/04-parent-child-demo) — Communication Parent / Enfant
- **Objectif :** Échanger des données et des événements entre composants.
- **Concepts :** `input()` / `@Input()`, `output()` / `@Output()`, liaison bidirectionnelle (`model()`).
- **Exemple clé :** [`parent-child-demo.ts`](./src/app/lessons/04-parent-child-demo/parent-child-demo.ts)

### 5. [05-defer-views](./src/app/lessons/05-defer-views) — Chargement Différé (`@defer`)
- **Objectif :** Optimiser le temps de chargement initial en téléchargeant les composants à la demande.
- **Concepts :** Blocs `@defer`, `@placeholder`, `@loading`, `@error` et déclencheurs (`on viewport`, `on idle`, `on interaction`, `when`).
- **Exemple clé :** [`defer.ts`](./src/app/lessons/05-defer-views/defer/defer.ts)

### 6. [06-dynamic-component](./src/app/lessons/06-dynamic-component) — Chargement Dynamique de Composants
- **Objectif :** Instancier et insérer des composants au moment de l'exécution sans déclaration statique.
- **Concepts :** Directive `[ngComponentOutlet]`, `ViewContainerRef.createComponent()`.
- **Exemple clé :** [`dynamic.ts`](./src/app/lessons/06-dynamic-component/dynamic/dynamic.ts)

### 7. [07-injection](./src/app/lessons/07-injection) — Injection de Dépendances (DI)
- **Objectif :** Partager de la logique et des services à travers l'arbre de composants.
- **Concepts :** Fonction `inject()`, hiérarchie des injecteurs (`root`, composant), `InjectionToken`.
- **Exemple clé :** [`logger.ts`](./src/app/lessons/07-injection/shared/services/logger.ts)

### 8. [08-directives-structurelles](./src/app/lessons/08-directives-structurelles) — Directives Structurelles Personnalisées
- **Objectif :** Manipuler la structure du DOM en ajoutant ou retirant des éléments.
- **Concepts :** `TemplateRef`, `ViewContainerRef`, création d'une directive de type conditionnel.
- **Exemple clé :** [`input-directives-structurelle.ts`](./src/app/shared/directives/input-directives-structurelle.ts)

### 9. [09-directives-attribut](./src/app/lessons/09-directives-attribut) — Directives d'Attribut Personnalisées
- **Objectif :** Modifier l'apparence et le comportement d'un élément existant.
- **Concepts :** `HostBinding`, `HostListener`, écoute des événements utilisateur (survol, focus).
- **Exemple clé :** [`input.ts`](./src/app/shared/directives/input.ts)

### 10. [10-pipes](./src/app/lessons/10-pipes) — Pipes Personnalisés (Purs & Impurs)
- **Objectif :** Transformer et formater les données affichées dans les templates.
- **Concepts :** Décorateur `@Pipe`, interface `PipeTransform`, différence entre pipe pur et impur.
- **Exemple clé :** [`impure-filter.pipe.ts`](./src/app/shared/pipes/impure-filter.pipe.ts)

### 11. [11-router](./src/app/lessons/11-router) — Routage et Navigation Avancée
- **Objectif :** Mettre en place une navigation complète dans une Single Page Application.
- **Concepts :** `Routes`, routes imbriquées (enfants), paramètres d'URL, `RouterLink`, `RouterOutlet`, Guards (`authGuard`, `formProtectionGuard`) et Resolvers (`answerResolver`).
- **Exemples clés :** [`app.routes.ts`](./src/app/lessons/11-router/app.routes.ts), [`auth-guard.ts`](./src/app/shared/guards/auth-guard.ts)

### 12. [12-form](./src/app/lessons/12-form) — Formulaires Réactifs (Reactive Forms)
- **Objectif :** Gérer des saisies complexes avec validation robuste.
- **Concepts :** `FormGroup`, `FormControl`, `FormArray`, `Validators` standards et validateurs personnalisés synchrones/asynchrones.
- **Exemple clé :** [`form-component.ts`](./src/app/lessons/12-form/components/form-component/form-component.ts)

### 13. [13-tests](./src/app/lessons/13-tests) — Tests Unitaires avec Vitest
- **Objectif :** Valider la fiabilité du code via des tests unitaires et d'intégration de composants.
- **Concepts :** `TestBed`, mocking de services, tests de composants DOM, tests de pipes et directives.
- **Exemples clés :** [`todo.spec.ts`](./src/app/lessons/13-tests/components/todo/todo.spec.ts), [`recap-vitest-angular.md`](./src/app/lessons/13-tests/recap-vitest-angular.md)

### 14. [14-animations](./src/app/lessons/14-animations) — Animations Angular
- **Objectif :** Enrichir l'interface utilisateur avec des transitions et animations fluides.
- **Concepts :** `@angular/animations`, `trigger`, `state`, `style`, `transition`, transitions `:enter` / `:leave`.
- **Exemple clé :** [14-animations](./src/app/lessons/14-animations)

---

## 🚀 Démarrage

```bash
npm install
ng serve
ng test
```
