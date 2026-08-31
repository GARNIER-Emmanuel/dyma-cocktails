# Guide SSR, SSG, CSR & Angular SSR

Ce document détaille les différentes stratégies de rendu web ainsi que l'utilisation du package `@angular/ssr`.

---

## 1. Les modes de rendu (CSR vs SSR vs SSG / Prerender)

### 🔹 CSR (Client-Side Rendering) — Rendu côté Client
- **Principe :** Le serveur renvoie un fichier HTML quasi-vide (`<app-root></app-root>`) et un bundle JavaScript. Le navigateur télécharge le JS, l'exécute, puis construit le DOM.
- **Avantages :** 
  - Hébergement très simple et peu coûteux (serveur de fichiers statiques / CDN / S3).
  - Navigation fluide une fois l'application chargée (Single Page Application).
  - Pas de charge processeur côté serveur.
- **Inconvénients :**
  - **SEO limité :** Les robots d'indexation simples et les scrapers de réseaux sociaux (Discord, WhatsApp, Twitter, Facebook) ne lisent pas toujours le JS et voient une page blanche sans meta tags.
  - **Temps de chargement initial (FCP/LCP) plus lent :** L'utilisateur attend le téléchargement et l'exécution de tout le JS avant de voir le moindre contenu.

---

### 🔹 SSR (Server-Side Rendering) — Rendu côté Serveur
- **Principe :** À **chaque requête utilisateur**, le serveur Node.js génère le code HTML complet de la page à la volée avec les données à jour, et l'envoie au client. Ensuite, l'**hydratation** attache la logique JS côté client.
- **Avantages :**
  - **SEO optimal :** Le HTML complet et les balises `<meta>` (`og:title`, etc.) sont lisibles immédiatement par tous les robots.
  - **Affichage rapide (FCP) :** L'utilisateur voit le contenu dès la première réponse HTTP.
  - Données toujours fraîches et personnalisables (ex: tableau de bord connecté, profil utilisateur).
- **Inconvénients :**
  - Nécessite un serveur actif en continu (Node.js / Express, Cloud Functions, Lambdas...).
  - Charge serveur (CPU/mémoire) à chaque requête.

---

### 🔹 SSG / Prerender (Static Site Generation)
- **Principe :** Les pages HTML sont générées **au moment du build** (`ng build`). Le serveur web se contente de servir ces fichiers HTML statiques pré-calculés.
- **Avantages :**
  - **Performance maximale (TTFB ultra-rapide) :** Servies directement depuis un CDN mondial.
  - **SEO parfait :** Pages complètes dès la première milliseconde.
  - Coût d'hébergement minime et haute sécurité (pas de serveur d'application à maintenir).
- **Inconvénients :**
  - Adapté uniquement aux pages dont le contenu ne change pas à chaque seconde (blogs, pages vitrines, fiches produits statiques).
  - Nécessite de relancer un build pour mettre à jour les pages.

---

## 2. Tableau comparatif

| Critère | CSR (Client) | SSR (Serveur à la volée) | SSG / Prerender (Build) |
| :--- | :--- | :--- | :--- |
| **Quand le HTML est généré ?** | Dans le navigateur | À chaque requête serveur | Au moment du `ng build` |
| **Hébergement requis** | CDN / Fichiers statiques | Serveur Node.js / Serverless | CDN / Fichiers statiques |
| **SEO & Réseaux sociaux** | ❌ Moyen / Faible | ✅ Excellent | ✅ Excellent |
| **Performance initiale (FCP)** | ⚠️ Lente (attend le JS) | ⚡ Rapide | ⚡⚡ Ultra rapide |
| **Idéal pour...** | Dashboards privés, back-offices | E-commerce dynamique, profils | Blogs, docs, landing pages |

---

## 3. Configuration des modes dans Angular (`ServerRoute`)

Dans [src/app/app.routes.server.ts](./src/app/app.routes.server.ts), Angular permet de mixer ces modes par route :

```ts
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // 1. SSR : calculé à la volée sur le serveur Node.js à chaque requête
  {
    path: 'cocktails/:cocktailId',
    renderMode: RenderMode.Server,
  },

  // 2. SSG / Prerender avec routes dynamiques : généré au build pour chaque ID
  {
    path: 'cocktails-static/:cocktailId',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const data = await (await fetch('https://restapi.fr/api/acocktails')).json();
      return data.map((c: any) => ({ cocktailId: c._id }));
    },
  },

  // 3. CSR : uniquement côté client (pas de rendu serveur)
  {
    path: 'admin/**',
    renderMode: RenderMode.Client,
  },

  // 4. Par défaut : Prerender pour toutes les routes statiques
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
```

---

## 4. La commande `ng add @angular/ssr`

### À quoi sert cette commande ?
Elle transforme une application Angular classique (CSR / SPA) en une application hybride supportant le **SSR**, le **Prerendering (SSG)** et l'**Hydratation**.

### Ce qu'elle fait automatiquement :

1. **Installe les dépendances requises :**
   - `@angular/ssr`
   - `express` et `@types/express`
   - `@angular/platform-server`

2. **Crée les fichiers d'architecture serveur :**
   - `src/main.server.ts` : Point d'entrée de l'application côté serveur.
   - `src/server.ts` : Serveur Node.js Express qui intercepte les requêtes et appelle le moteur de rendu Angular (`AngularNodeAppEngine`).
   - `src/app/app.routes.server.ts` : Configuration du mode de rendu par route (`RenderMode.Server`, `RenderMode.Prerender`, `RenderMode.Client`).

3. **Met à jour la configuration :**
   - **`angular.json`** : Active `"outputMode": "server"`, configure `"ssr": { "entry": "src/server.ts" }` et le builder `@angular/build:application`.
   - **`app.config.ts`** : Ajoute `provideClientHydration()` pour activer l'hydratation DOM côté navigateur.
   - **`package.json`** : Ajoute le script `"serve:ssr:<nom-projet>": "node dist/<nom>/server/server.mjs"`.

---

## 5. Commandes utiles

```bash
# Lancer le serveur de développement avec SSR actif
ng serve

# Compiler pour la production (génère dist/browser et dist/server)
ng build

# Démarrer le serveur de production Node Express
npm run serve:ssr:dymassr
```
