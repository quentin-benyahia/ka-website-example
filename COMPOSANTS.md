# 🧩 Système de Composants HTML/CSS/JS

## 🎯 Problème résolu

Éviter la répétition du code de navigation et footer sur chaque page, tout en gardant du HTML/CSS/JS vanilla (pas de framework).

## 📁 Fichiers créés

-   `navbar.js` - Composant de navigation
-   `footer.js` - Composant de footer
-   `template-exemple.html` - Exemple d'utilisation
-   `agenda-new.html` - Page agenda avec le nouveau système

## 🚀 Comment utiliser

### 1. Dans le `<head>` de chaque page

```html
<script src="navbar.js"></script>
<script src="footer.js"></script>
```

### 2. Dans le `<body>`

```html
<body class="bg-gray-900 text-white">
    <!-- Navigation sera injectée automatiquement ici -->

    <!-- Votre contenu -->
    <main>...</main>

    <!-- Footer sera injecté automatiquement ici -->

    <script src="script.js"></script>
</body>
```

### 3. Supprimer l'ancien code

❌ **Plus besoin de :**

```html
<nav class="fixed top-0...">
    <!-- Tout ce code de navigation -->
</nav>

<footer class="bg-black/90...">
    <!-- Tout ce code de footer -->
</footer>
```

## ✨ Avantages

-   **DRY** (Don't Repeat Yourself) - Code écrit une seule fois
-   **Maintenance facile** - Modifier un seul fichier met à jour toutes les pages
-   **Page active automatique** - La navbar détecte automatiquement la page courante
-   **Cohérence garantie** - Impossible d'avoir des navbars différentes
-   **HTML plus léger** - Moins de code répétitif dans chaque page

## 🔧 Personnalisation

### Modifier la navigation

1. Ouvrir `navbar.js`
2. Modifier la variable `navbarHTML`
3. Sauvegarder → Toutes les pages sont mises à jour !

### Ajouter un lien

```javascript
<li>
    <a
        href="nouvelle-page.html"
        class="nav-link ${currentPage === 'nouvelle-page' ? 'active' : ''}"
    >
        Nouvelle Page
    </a>
</li>
```

### Modifier le footer

1. Ouvrir `footer.js`
2. Modifier la variable `footerHTML`
3. Sauvegarder → Tous les footers sont mis à jour !

## 🔄 Migration des pages existantes

Pour migrer une page existante :

1. Ajouter les scripts dans le `<head>`
2. Supprimer tout le code `<nav>...</nav>`
3. Supprimer tout le code `<footer>...</footer>`
4. Garder uniquement le contenu principal

## 📝 Exemple complet

Voir `template-exemple.html` pour un exemple complet d'utilisation.

## 🌟 Détection automatique de page

Le système détecte automatiquement la page courante :

-   `index.html` → menu "Accueil" actif
-   `agenda.html` → menu "Agenda de l'univers" actif
-   `contact.html` → menu "Contact et don" actif
-   etc.

## 💡 Alternative : Includes HTML

Si vous préférez des fichiers HTML séparés :

```javascript
// Alternative avec fetch
fetch("navbar.html")
    .then((response) => response.text())
    .then((html) => {
        document.body.insertAdjacentHTML("afterbegin", html);
    });
```

Mais la solution JavaScript directe est plus simple et ne nécessite pas de serveur web.
