# Guide : Tests Unitaires dans Angular — CLI par défaut vs Vitest

Ce document récapitule les différences fondamentales entre l'approche historique d'Angular pour les tests et la nouvelle approche basée sur Vitest, les raisons d'adopter Vitest, ainsi que la configuration étape par étape.

---

## 1. Différence : Angular CLI par défaut vs Vitest

| Critère | Angular CLI par défaut (Karma / Jasmine) | Nouvelle approche (Vitest + `@angular/build:unit-test`) |
| :--- | :--- | :--- |
| **Moteur d'exécution** | **Karma** : Lance un vrai navigateur (Chrome headless). Lourd et lent. | **Vitest** : Moteur Node / Vite ultra-rapide avec simulation DOM via **jsdom**. |
| **Framework de test** | **Jasmine** : syntaxe `describe`, `it`, `expect` historique. | **Vitest** : compatible avec l'API Jasmine/Jest (`describe`, `it`, `expect`), mais enrichi avec ESM natif, multithreading et mock moderne (`vi.fn()`, `vi.spyOn()`). |
| **Vitesse d'exécution** | Lente (démarrage du navigateur, packaging Webpack). | **Ultra rapide** (HMR pour les tests, exécution parallèle multithreadée). |
| **Statut dans l'écosystème** | **Déprécié** par l'équipe Angular (Karma n'est plus activement maintenu). | **Le futur officiel** supporté nativement par le nouveau système de build Angular (`@angular/build`). |

---

## 2. Pourquoi intégrer Vitest ?

1. **Performances incomparables** : Exécution quasi-instantanée de la suite de tests, watch mode ultra réactif.
2. **Karma est obsolète** : Déprécié officiellement depuis Angular 16+.
3. **CI/CD plus simple et légère** : Pas besoin d'installer Chrome / Chromium sur les runners Docker / GitHub Actions.
4. **Écosystème moderne** : Support TypeScript et ESM sans surcouche lourde, intégration native avec Vite et l'outillage moderne.

---

## 3. Comment intégrer et configurer Vitest dans Angular

### Étape 1 : Dépendances nécessaires

Installer Vitest et jsdom :
```bash
npm install -D vitest jsdom
```

### Étape 2 : Configurer `angular.json`

Dans la section `architect` de votre projet (`angular.json`), définir le builder de test :

```json
"test": {
  "builder": "@angular/build:unit-test",
  "options": {
    "tsConfig": "tsconfig.spec.json",
    "runnerConfig": true
  }
}
```

- `"builder": "@angular/build:unit-test"` : utilise le builder de test natif d'Angular.
- `"runnerConfig": true` : indique à Angular de charger le fichier de configuration `vitest-base.config.ts`.

### Étape 3 : Fichier `vitest-base.config.ts`

Créer à la racine du projet le fichier `vitest-base.config.ts` :

```typescript
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
  },
});
```

`globals: true` permet d'utiliser `describe`, `it`, `expect`, `beforeEach` globalement sans devoir les importer explicitement dans chaque fichier `.spec.ts`.

### Étape 4 : Fichier `tsconfig.spec.json`

Créer à la racine le fichier `tsconfig.spec.json` pour la compilation TypeScript des tests :

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/spec",
    "types": [
      "vitest/globals"
    ]
  },
  "include": [
    "src/**/*.spec.ts",
    "src/**/*.d.ts"
  ]
}
```

### Étape 5 : Support global de l'IDE (`tsconfig.json`)

Pour éviter que l'IDE (VSCode / WebStorm) n'affiche l'erreur `Cannot find name 'describe'` ou `Cannot find name 'expect'` lors de l'édition :

Ajouter `"types": ["vitest/globals"]` dans le `tsconfig.json` racine :

```json
{
  "compilerOptions": {
    "types": [
      "vitest/globals"
    ],
    ...
  }
}
```

---

## 4. Lancer les tests

```bash
# Lancer les tests une fois
ng test --watch=false

# Lancer les tests en mode interactif / watch
ng test
```
