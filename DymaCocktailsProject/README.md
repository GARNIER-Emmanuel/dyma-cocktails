# Dyma Cocktails Project 🍹

Application complète de gestion et commande de cocktails développée tout au long du cursus Angular Dyma. Elle intègre l'ensemble des bonnes pratiques d'architecture, de modularité et de gestion d'état réactive.

---

## 🎯 Fonctionnalités Principales

1. **Catalogue de Cocktails :**
   - Affichage en liste et vue détaillée dynamique.
   - Filtrage et sélection en temps réel via des signaux.
   - [Cocktails View](./src/app/views/cocktails/cocktails.ts) | [Détails](./src/app/views/cocktails/components/cocktail-details.ts) | [Liste](./src/app/views/cocktails/components/cocktails-list.ts)

2. **Panier d'Ingrédients (Cart) :**
   - Ajout dynamique des ingrédients nécessaires à la préparation d'un cocktail.
   - Gestion d'état centralisée via le service de panier.
   - [Cart View](./src/app/views/cart/cart.component.ts) | [Cart Service](./src/app/shared/services/cart.service.ts)

3. **Espace Administration (CRUD complet) :**
   - Listing des cocktails avec actions de suppression et modification.
   - Formulaire réactif complexe avec validation pour l'ajout et l'édition de cocktails.
   - [Admin View](./src/app/views/admin/admin.component.ts) | [Admin Routes](./src/app/views/admin/admin.routes.ts) | [Formulaire Cocktail](./src/app/views/admin/views/admin-cocktails/views/admin-cocktails-form.component.ts)

4. **Architecture & Services :**
   - Routage avec chargement modulaire et routes enfants ([`app.routes.ts`](./src/app/app.routes.ts)).
   - Service HTTP réactif pour les données cocktails ([`cocktails.service.ts`](./src/app/shared/services/cocktails.service.ts)).
   - Données initiales et mock API ([`seed.ts`](./src/app/shared/data/seed.ts)).

---

## 🏗️ Architecture du Projet

```text
src/app/
├── components/           # Composants globaux (Header, Footer)
├── shared/
│   ├── data/             # Données de seed et mocks
│   ├── interfaces/       # Modèles TypeScript (Cocktail, Ingrédients)
│   └── services/         # CocktailsService, CartService
└── views/
    ├── admin/            # Gestion CRUD administrateur
    ├── cart/             # Gestion du panier et ingrédients
    ├── cocktails/        # Affichage catalogue et détails
    └── not-found/        # Page 404
```

---

## 🚀 Démarrage

```bash
npm install
ng serve
```
Application accessible sur `http://localhost:4200/`.
