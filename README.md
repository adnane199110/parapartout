# Parapartout — site boutique

Site statique (HTML/CSS/JS, sans build) pour **Parapartout**, parapharmacie et dermo-cosmétique au Maroc.
Hébergé sur GitHub Pages. Bilingue français / arabe avec RTL.

## Structure

```
index.html              page unique (accueil, catégories, boutique, contact)
assets/styles.css       design
assets/app.js           panier, filtres, recherche, aperçu produit, commande WhatsApp
assets/favicon.svg      icône du site
data/products.json      catalogue : produits, catégories, prix, stock
```

## Modifier le catalogue

Tout se passe dans `data/products.json` :

- `products[].name_fr` / `name_ar` — nom du produit dans les deux langues
- `products[].price` — prix en dirhams (nombre entier)
- `products[].stock` — `"in"` (disponible) ou `"out"` (épuisé, impossible à ajouter au panier)
- `products[].image` — chemin de la photo, par ex. `assets/products/creme.jpg` (vide = emplacement photo)
- `products[].category` — `visage`, `corps`, `cheveux`, `bebe`, `complements` ou `solaires`
- `products[].placeholder` — `true` affiche la mention « provisoire » ; passer à `false` quand le produit est réel

Ajouter un produit = copier un bloc `{ ... }` et changer `id` (unique), les noms, le prix, le stock, l'image.

## Numéro WhatsApp

Une seule constante, en haut de `assets/app.js` :

```js
const WHATSAPP_NUMBER = "212670836991";
```

Format international, chiffres uniquement (Maroc = 212 + numéro sans le 0).

## Publier

Le site est servi par GitHub Pages depuis la branche `main`, à la racine.
Après une modification : commit + push sur `main`, la mise en ligne prend une minute.

## À compléter

- [ ] Noms et prix réels des produits
- [ ] Photos (dossier `assets/products/`)
- [ ] Fiches produit (ingrédients, contenance, conseils)
- [ ] Numéro WhatsApp définitif
- [ ] E-mail et horaires de contact
- [ ] Mentions légales et conditions de vente
- [ ] Photo de marque pour la page d'accueil
- [ ] Nom de domaine
