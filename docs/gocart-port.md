# Port GoCart : décisions et plan

Document de travail pour le passage du site Parapartout au niveau de design de
**GreatStackDev/gocart** (MIT, 1027 ★, Next.js 15 / React 19 / Tailwind 4 / Redux).
Écrit après inspection du dépôt cloné, pour être exécuté dans une passe dédiée.

## Ce que GoCart apporte visuellement

Composants relevés dans le dépôt :

| GoCart | Ce qu'il fait | Notre équivalent actuel |
|---|---|---|
| `Navbar.jsx` | barre fine (promo), recherche large, compte, panier, menu mobile | `header-main` + `cat-nav` |
| `Hero.jsx` | bannière avec accroche, CTA, visuel | `.hero-banner` |
| `CategoriesMarquee.jsx` | bandeau de catégories qui défile | `#catGrid` |
| `BestSelling.jsx` | rangée produits mise en avant | `#bestGrid` |
| `LatestProducts.jsx` | grille catalogue | `#productGrid` |
| `OurSpec.jsx` | bandeau de réassurance | `.trust` |
| `ProductCard.jsx` | carte produit (badge, marque, nom, prix, ajout rapide) | `productCard()` |
| `ProductDetails.jsx` | fiche produit (galerie, variantes, quantité) | `#quickView` |
| `OrderSummary.jsx` | récapitulatif de commande | `#cartDrawer` |
| `Footer.jsx`, `Newsletter.jsx` | pied de page riche + inscription | `.site-footer` |

Style : Tailwind 4 par défaut, cartes arrondies, ombres douces, grille dense,
typographie sans-serif, accents de couleur pleins (boutons noirs/verts), bandeaux
défilants. Aucun fichier de thème personnalisé : tout est en classes utilitaires.

## Décision de portage

Deux options ont été pesées :

1. **Adopter Next.js + React + Redux** (le dépôt tel quel). Fidélité maximale, mais
   il faut réécrire le catalogue, le panier, la commande WhatsApp et le bilinguisme
   RTL en React, exporter en statique (`output: 'export'`), et traîner un tableau de
   bord administrateur et des dépendances dont la boutique n'a pas besoin.
2. **Porter la couche de design** (structure, classes, composants) dans notre site
   statique actuel, avec Tailwind compilé à la construction, en gardant
   `data/products.json`, `app.js` (panier, recherche, WhatsApp, RTL) et la logique
   déjà testée.

**Option 2 retenue.** Elle donne le rendu GoCart sans exposer la boutique à une
réécriture complète du panier et de la recherche, qui sont aujourd'hui testés et
qui fonctionnent. Le catalogue reste un fichier JSON que le propriétaire édite
directement sur GitHub.

## Étapes du portage

1. Ajouter Tailwind 4 au dépôt (`package.json`, `tailwind.config`, `src/input.css`)
   et compiler vers `assets/styles.css`.
2. Reprendre les composants GoCart un par un, dans cet ordre : `Navbar`, `Hero`,
   `CategoriesMarquee`, `ProductCard`, `BestSelling`, `OurSpec`, `Footer`.
3. Conserver les points d'accroche JS existants (`#productGrid`, `#cartButton`,
   `#quickView`, `#cartDrawer`, `#searchInput`, `#filterChips`, `.lang-opt`) pour
   que `app.js` continue de fonctionner sans réécriture.
4. RTL : GoCart est conçu en LTR. Utiliser les variantes logiques Tailwind
   (`ms-*`, `me-*`, `start-*`, `end-*`) et non `ml-*`/`mr-*`, sinon la version
   arabe casse.
5. Rejouer la liste de requêtes de recherche sur l'URL publique après le portage.

## Construction et mise en ligne

Le propriétaire ne doit jamais lancer de commande. Le flux cible :

- il modifie `data/products.json` (ou une photo) directement sur GitHub ;
- un push sur `main` déclenche `.github/workflows/deploy.yml` ;
- l'action installe les dépendances, compile Tailwind, publie sur GitHub Pages.

Le README doit décrire ce flux en une phrase : « Modifiez le fichier, validez, le
site se met à jour en une à deux minutes. »

Prérequis à vérifier avant de basculer : la source GitHub Pages doit passer de
« Deploy from a branch » à « GitHub Actions ». À faire dans la même passe que le
workflow, sinon le site cesse d'être servi.

## Licence

GoCart est sous licence MIT (voir `LICENSE.md` du dépôt). La mention
« Design basé sur GoCart (MIT, GreatStackDev) » doit figurer dans le README et
dans `CREDITS.md` du site.
