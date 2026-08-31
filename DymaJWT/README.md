# Dyma JWT — Authentification & Sécurité Angular 🔐

Ce projet met en œuvre un flux d'authentification complet basé sur des JSON Web Tokens (JWT) avec Angular.

---

## 🎯 Fonctionnalités & Concepts Clés

### 1. Inscription & Connexion (Sign-up / Sign-in)
- Formulaires réactifs avec validation stricte (email, mot de passe).
- Appels API d'authentification auprès d'un backend REST.
- [Formulaire Connexion](./src/app/views/signin/signin.ts) | [Formulaire Inscription](./src/app/views/signup/signup.ts)

### 2. Gestion de Session & Stockage du Token
- Gestion de l'état connecté/déconnecté via un signal réactif `currentUser`.
- Stockage sécurisé du token JWT et persistance de la session utilisateur.
- [Auth Service](./src/app/shared/services/authservice.ts) | [User Service](./src/app/shared/services/userservice.ts)

### 3. Protection des Routes (AuthGuard)
- Guard fonctionnel `authGuard` bloquant l'accès aux pages privées (ex: `/profile`) pour les utilisateurs non authentifiés avec redirection automatique vers `/signin`.
- [Auth Guard](./src/app/shared/guards/auth-guard.ts) | [Routage](./src/app/app.routes.ts)

---

## 🚀 Démarrage

```bash
npm install
ng serve
```
