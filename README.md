# Golden Glow – site catalogue

Site vitrine et catalogue de **Golden Glow**, soins de la peau Made in Cameroon (Douala).
Commande sur WhatsApp, produit par produit ou avec le panier. HTML, CSS et JavaScript, sans framework.

## Structure

```
index.html          Accueil
boutique.html       Boutique (onglets Corps / Visage / Kits)
produit.html        Fiche produit (produit.html?id=…)
kits.html           Kits et routines, offres du moment
histoire.html       Notre histoire
goldies.html        La parole aux Goldies (témoignages, vidéos)
livraison.html      Livraison et paiement
contact.html        Contact, plan, FAQ
css/style.css       Styles (palette en haut du fichier)
js/data.js          ★ PRODUITS, PRIX ET INFOS : le seul fichier à modifier au quotidien
js/app.js           Menu, panier, WhatsApp, affichage des pages
assets/img/         Favicon, image de partage, futures photos
sitemap.xml, robots.txt, site.webmanifest
```

## Documents

- `NOTICE.md` : modifier un prix, ajouter un produit ou une photo
- `A-DEMANDER-A-LA-GERANTE.md` : la liste des informations à récupérer
- `CREDITS.md` : l'origine et la licence des images

## Palette

| Rôle | Couleur | Hex |
|---|---|---|
| Brun chocolat (textes, pied de page) | ■ | `#3B2314` |
| Brun moyen (flacons) | ■ | `#6B4226` |
| Or | ■ | `#C9A227` |
| Or profond (texte doré lisible) | ■ | `#B8891E` |
| Jaune doré (boutons, accents) | ■ | `#F1CF5B` / `#E8B923` |
| Beige clair (sections) | ■ | `#F6EDDC` |
| Crème (fond) | ■ | `#FBF6EC` |
| Vert palmier | ■ | `#3F5E3A` |
| Vert WhatsApp | ■ | `#1FA855` |

Polices : **Great Vibes** (logo), **Playfair Display** (titres), **Nunito** (texte), via Google Fonts.

## Tester en local

Double-cliquez sur `index.html`, ou lancez `python3 -m http.server` dans le dossier
puis ouvrez http://localhost:8000.
