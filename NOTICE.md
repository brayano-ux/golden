# Notice : modifier un prix ou ajouter un produit

Tout se passe dans **un seul fichier : `js/data.js`**. Ouvrez-le avec un éditeur de texte
(Bloc-notes, ou mieux Notepad++ / VS Code). Pas besoin de toucher aux pages HTML.

> ⚠️ Gardez bien les guillemets `"…"`, les virgules `,` en fin de ligne et les accolades `{ }`.
> Une virgule oubliée suffit à faire disparaître les produits. Après chaque changement,
> ouvrez le site et vérifiez que la boutique s'affiche.

## Modifier un prix

Cherchez le produit (Ctrl+F, tapez son nom), puis changez le nombre après `price:`.
Écrivez le prix **sans espace ni « FCFA »** :

```js
price: 8000,          // affiché « 8 000 FCFA »
```

- Prix pas encore fixé : `price: null,` → le site affiche « Prix à définir ».
- Prix barré (promotion) : ajoutez `oldPrice: 15000,` → le site affiche le prix barré et le badge « -33 % ».
- Fin de la promotion : supprimez la ligne `oldPrice`.
- Produit à plusieurs formats : modifiez les prix dans `variants` :

```js
variants: [
  { label: "250 ml", price: 10000 },
  { label: "500 ml", price: 12000 }
],
```

## Ajouter un produit

1. Copiez un bloc produit entier, de `{` jusqu'à `},` inclus.
2. Collez-le juste après, avant le `];` final de la liste.
3. Changez au minimum :
   - `id` : identifiant unique, en minuscules, sans espace ni accent (ex. `"savon-curcuma"`). Il apparaît dans l'adresse de la page : `produit.html?id=savon-curcuma`.
   - `name`, `category` (`"corps"`, `"visage"` ou `"kits"`), `price`, `size`
   - `short` (1 phrase pour la carte) et `description` (fiche produit)
   - `benefits`, `ingredients`, `usage`, `skin`
   - `art` : dessin provisoire (`"bottle"`, `"jar"`, `"butter"`, `"serum"`, `"trio"`, `"kit"`)
4. `featured: true` pour le mettre sur l'accueil (3 ou 4 produits maximum).
5. `pairWith: ["id-1", "id-2"]` pour proposer des produits à associer.
6. Ajoutez sa ligne dans `sitemap.xml` pour Google.

## Ajouter la vraie photo d'un produit

1. Préparez la photo : 1200 px de large au maximum, au format WebP (https://squoosh.app), moins de 150 Ko.
2. Placez-la dans le dossier `assets/img/` (ex. `assets/img/creme-24k.webp`).
3. Dans le produit, ajoutez : `image: "assets/img/creme-24k.webp",`

Le dessin provisoire est alors remplacé partout (boutique, fiche, panier).

## Autres réglages dans `js/data.js` (partie `GG.SITE`)

| Pour changer… | Modifiez… |
|---|---|
| Numéro WhatsApp | `whatsapp` (format `237XXXXXXXXX`) et `phoneDisplay` |
| Adresse, horaires | `address`, `hours`, `mapsQuery` (recherche Google Maps) |
| Frais de livraison | `delivery` : `fee: 1500, delay: "24 h"` |
| Offres du moment | `offers` |
| FAQ | `faq` |
| Témoignages | `testimonials` (voir l'exemple en commentaire) |
| Masquer les « À compléter » jaunes | `showTodo: false` **avant la mise en ligne** |

## Mettre le site en ligne

Le site est statique : il suffit d'envoyer tous les fichiers chez un hébergeur
(Netlify, Vercel, GitHub Pages, ou l'hébergeur du nom de domaine). Ensuite :
remplacez `https://www.golden-glow.cm` par le vrai domaine dans les pages HTML
(balises `canonical` et `og:image`), dans `sitemap.xml`, dans `robots.txt` et dans `js/data.js`.
