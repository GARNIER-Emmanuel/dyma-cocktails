# Angular Internationalization (i18n)

Projet d'apprentissage et de test de l'internationalisation (i18n) avec Angular.

---

## 📌 Extraction des messages à traduire

Pour extraire automatiquement tous les textes marqués avec l'attribut `i18n` dans les templates HTML :

```bash
ng extract-i18n --output-path src/locale
```

### Que fait cette commande ?

1. **Parcourt l'application** à la recherche des balises contenant l'attribut `i18n`.
2. **Génère un fichier source de traduction** (par défaut au format XLIFF 1.2 : `messages.xlf`) dans le dossier `src/locale/`.
3. Sert de base pour créer les fichiers de traduction cibles (ex: `messages.en.xlf`).

---

## ⚙️ Configuration (`angular.json`)

### 1. Déclarer la locale source et les locales cibles

```json
"i18n": {
  "sourceLocale": "fr",
  "locales": {
    "en-US": "src/locale/messages.en.xlf"
  }
}
```

### 2. Définir les locales à compiler lors du build

Dans `architect.build.options` :

```json
"localize": [
  "fr",
  "en-US"
]
```

---

## 🚀 Commandes utiles

- **Extraire les textes :** `ng extract-i18n --output-path src/locale`
- **Build multilingue :** `ng build` (génère un sous-dossier par langue dans `dist/`)
- **Servir une langue spécifique en dev :** `ng serve --configuration=fr` ou `ng serve --configuration=en-US`
