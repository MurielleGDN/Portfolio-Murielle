# Portfolio de GUEDENON Murielle

Portfolio personnel : sites web, applications et compétences. Étudiante en Licence 3 Informatique de Gestion, avec un cap vers la cybersécurité et le cloud.

Site statique en HTML, CSS et JavaScript, sans framework, sans base de données et sans dépendance à installer.

## Lancer le site en local

Ouvrir le fichier `index.html` dans un navigateur. Pour un rechargement automatique pendant que l'on modifie le code, utiliser l'extension « Live Server » de VS Code.

## Organisation des fichiers

- `index.html` : tout le contenu (textes, compétences, projets, contact), écrit directement dans la page.
- `css/portfolio.css` : le design (couleurs, mise en page, animations CSS).
- `js/portfolio.js` : les interactions seulement (apparition au scroll, braises, curseur, formulaire). Le site reste lisible si le JavaScript est désactivé.
- `js/init.js` : ajoute la classe `js` à la page pour que les animations ne cachent le contenu que lorsque le JavaScript fonctionne.
- `_headers` : en-têtes de sécurité HTTP appliqués par Netlify.
- `images/` : portrait, aperçu du lien (`apercu.jpg`) et captures des projets (`images/projets/`).

## Accessibilité et performance

- Les animations s'arrêtent pour les personnes qui ont activé « réduire les animations » dans leur système.
- Le curseur personnalisé n'est actif que sur ordinateur avec une souris.
- Aucune librairie JavaScript : seules les polices Inter et Orbitron sont chargées depuis Google Fonts.

## Sécurité

Le site n'a ni base de données, ni compte utilisateur, ni script externe. Le fichier `_headers` impose notamment une Content-Security-Policy qui n'autorise que les scripts du site lui-même, `X-Content-Type-Options: nosniff`, une politique de référent et l'interdiction d'afficher le site dans une iframe. Après chaque déploiement, les en-têtes peuvent être vérifiés sur https://securityheaders.com.

Le formulaire de contact n'envoie aucune donnée à un serveur : il ouvre WhatsApp avec le message déjà écrit.

## Déploiement

Hébergé sur Netlify : le dossier est publié tel quel, sans commande de build.

## Ce qui reste à faire

- Ajouter les captures d'écran des projets dans `images/projets/`.
- Remplacer les valeurs `A_REMPLIR` dans `index.html` (e-mail, LinkedIn, numéro WhatsApp, adresse du site pour l'aperçu de lien).
- Publier les dépôts des projets avec un README chacun.
