# Parapartout — site boutique

Boutique statique (HTML/CSS/JS, sans build) pour **Parapartout**, parapharmacie et
dermo-cosmétique au Maroc. Hébergée sur GitHub Pages, bilingue français / arabe
avec RTL.

- Site : https://adnane199110.github.io/parapartout/
- Arabe : https://adnane199110.github.io/parapartout/?lang=ar

## Structure

```
index.html              page boutique (accueil, catégories, marques, catalogue, conseils, livraison, contact)
assets/styles.css       design
assets/app.js           panier, filtres, recherche, aperçu produit, commande WhatsApp
assets/img/             photos de catégories et d'accueil (Pexels, licence libre — voir CREDITS.md)
assets/favicon.svg      icône du site
data/products.json      catalogue : produits, catégories, prix, stock
```

## Modifier le catalogue

Tout se passe dans `data/products.json` :

- `brand` — marque affichée sur la carte
- `name_fr` / `name_ar` — nom du produit dans les deux langues
- `size` — contenance affichée (« 40 ml », « 1 L »…)
- `price` — prix en dirhams (nombre entier) ; `priceOld` facultatif pour un prix barré
- `stock` — `"in"` (disponible) ou `"out"` (épuisé, impossible à ajouter au panier)
- `image` — chemin d'une photo, par ex. `assets/products/creme.jpg` (vide = tuile typographique)
- `category` — `visage`, `corps`, `cheveux`, `bebe`, `complements` ou `solaires`
- `shape` — silhouette de la tuile quand il n'y a pas de photo : `bottle`, `jar`, `tube`, `pump`, `spray`, `box`, `pouch`
- `bestSeller` — `true` pour apparaître dans « Meilleures ventes » et dans la colonne d'accueil
- `priceProvisional` — `true` affiche l'astérisque « prix indicatif » ; passer à `false` quand le prix est confirmé
- `priceSource` / `priceCheckedAt` — d'où vient le prix et quand il a été relevé (documentation, non affiché)

Ajouter un produit = copier un bloc `{ ... }`, changer `id` (unique) et les champs.

## Numéro WhatsApp

Une seule constante, en haut de `assets/app.js` :

```js
const WHATSAPP_NUMBER = "212670836991";
```

Format international, chiffres uniquement (Maroc = 212 + numéro sans le 0).

## Publier

GitHub Pages sert la branche `main`, à la racine. Après une modification :
commit + push sur `main`, la mise en ligne prend une minute.

## À compléter

- [ ] Noms, contenances et prix de vente réels (les prix actuels sont des références de marché, marquées `priceProvisional`)
- [ ] Photos de produit dans `assets/products/`
- [ ] Fiches produit (ingrédients, contenance, conseils)
- [ ] Conditions de livraison à confirmer : offerte dès 500 DH, 24–72 h, paiement à la livraison, retours 7 jours
- [ ] Numéro WhatsApp définitif
- [ ] E-mail et horaires de contact
- [ ] Mentions légales, CGV, confidentialité
- [ ] Confirmation que les marques citées sont bien approvisionnées par des distributeurs agréés
- [ ] Nom de domaine
