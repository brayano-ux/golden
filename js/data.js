/* =========================================================================
   GOLDEN GLOW — FICHIER DE DONNÉES UNIQUE
   -------------------------------------------------------------------------
   C'est ICI que l'on modifie : prix, produits, numéro WhatsApp, adresse,
   horaires, livraison, FAQ, témoignages, offres.
   Aucune autre page n'a besoin d'être touchée pour ces changements.
   Les champs marqués  "À COMPLÉTER"  sont à confirmer avec la gérante.
   ========================================================================= */

window.GG = {};

/* ----------------------------- INFOS DU SITE ----------------------------- */
GG.SITE = {
  name: "Golden Glow",
  domain: "https://www.golden-glow.cm",          // À CONFIRMER : nom de domaine souhaité
  whatsapp: "237697820775",                      // format international, sans + ni espaces
  phoneDisplay: "+237 697 82 07 75",
  instagram: "golden.gloww1",
  instagramUrl: "https://www.instagram.com/golden.gloww1/",
  tiktokUrl: "https://www.tiktok.com/@golden.gloww1",   // À CONFIRMER : identifiant TikTok exact
  shopPartner: "Waoohh Shop",

  /* Adresse (à confirmer) */
  address: "Rue IPPB, Bonamoussadi, près du collège IPPB, avant le carrefour Kostit, Douala",
  mapsQuery: "Collège IPPB Bonamoussadi Douala Cameroun",   // sert au plan Google Maps intégré

  /* Horaires (à confirmer) */
  hours: "Du lundi au samedi, de 9 h à 20 h",

  /* Paiement (à confirmer) */
  payments: ["Orange Money", "MTN MoMo", "Espèces à la livraison ou en boutique"],

  /* Afficher en jaune les champs « À compléter » aux visiteurs ?
     true  = mode préparation (la gérante voit ce qui manque)
     false = mode mise en ligne (les champs vides sont masqués proprement) */
  showTodo: true,

  /* Mention affichée près des prix */
  priceNote: "Prix indicatifs, confirmés à la commande.",

  /* Frais et délais de livraison par ville — À COMPLÉTER */
  delivery: [
    { city: "Douala",             fee: null, delay: null },
    { city: "Yaoundé",            fee: null, delay: null },
    { city: "Autres villes du Cameroun", fee: null, delay: null }
  ],

  /* Offres du moment (page Kits & routines + accueil) */
  offers: [
    { title: "Kit Glow Up", text: "10 000 FCFA au lieu de 15 000 FCFA : 5 000 FCFA d'économie.", productId: "kit-glow-up" },
    { title: "Livraison partout au Cameroun", text: "Commandez sur WhatsApp, on s'occupe du reste 💛" }
  ],

  /* Témoignages — À REMPLIR avec l'accord écrit des clientes.
     Exemple :
     { name: "Prénom", city: "Douala", text: "Mon avis…", product: "creme-visage-24k" }
     Vidéos : { video: "https://www.youtube.com/embed/XXXX", name: "Prénom" }               */
  testimonials: [],

  /* Questions fréquentes */
  faq: [
    { q: "Les produits conviennent-ils aux hommes ?",
      a: "Oui 💛 Golden Glow est une marque unisexe : les soins sont pensés pour toutes les carnations, pour les femmes comme pour les hommes." },
    { q: "Quels résultats puis-je attendre ?",
      a: "Nos soins visent à révéler l'éclat naturel de votre peau, à la rendre plus douce et plus lumineuse. Les résultats varient d'une personne à l'autre selon le type de peau et la régularité d'utilisation. [À CONFIRMER avec la gérante]" },
    { q: "En combien de temps voit-on la différence ?",
      a: "Chaque peau est unique. Beaucoup de Goldies parlent d'une peau plus douce dès les premières utilisations, puis d'un teint plus lumineux avec une routine régulière. [Délai à confirmer avec la gérante]" },
    { q: "Comment se passe la livraison ?",
      a: "Nous livrons partout au Cameroun. Vous commandez sur WhatsApp, nous confirmons le prix, les frais et le délai selon votre ville, puis nous expédions. Vous pouvez aussi retirer votre commande à Bonamoussadi." },
    { q: "Comment puis-je payer ?",
      a: "Par Mobile Money (Orange Money ou MTN MoMo) ou en espèces, à la livraison ou en boutique." },
    { q: "Puis-je tester le produit avant de l'utiliser partout ?",
      a: "Oui, c'est même recommandé : appliquez une petite quantité sur une zone discrète (pli du coude) et attendez 24 h avant la première utilisation complète." },
    { q: "J'ai la peau sensible, que faire ?",
      a: "Faites toujours le test décrit ci-dessus et lisez la composition. En cas de doute ou de problème de peau, demandez l'avis d'un professionnel de santé. Écrivez-nous sur WhatsApp, on vous conseille avec plaisir." },
    { q: "Comment commander ?",
      a: "Ajoutez vos soins au panier puis cliquez sur « Commander sur WhatsApp » : votre message est déjà écrit, il ne reste qu'à l'envoyer." }
  ]
};

/* ------------------------------- PRODUITS --------------------------------
   Champs :
   id           identifiant unique (sans espace, utilisé dans l'URL)
   name         nom affiché
   category     "corps" | "visage" | "kits"
   price        prix en FCFA, ou null = « prix à définir »
   oldPrice     ancien prix barré (facultatif)
   variants     facultatif : [{label, price}] pour plusieurs formats
   size         contenance (null = À COMPLÉTER)
   art          dessin de remplacement : bottle | jar | butter | trio | kit | serum
   image        facultatif : "assets/img/mon-produit.webp" (photo originale)
   featured     true = affiché sur l'accueil
   short        description courte (cartes)
   description  description complète (fiche)
   benefits     liste de bienfaits
   ingredients  texte exact (null = À COMPLÉTER)
   highlights   actifs mis en avant (à confirmer)
   usage        mode d'emploi (null = À COMPLÉTER)
   skin         types de peau
   cautions     précautions
   pairWith     ids de produits à associer
   -------------------------------------------------------------------------*/
const COMMON_CAUTIONS = "Usage externe uniquement. Évitez le contour des yeux et les muqueuses. Faites un test sur une petite zone 24 h avant la première utilisation. En cas d'irritation, arrêtez et rincez à l'eau claire. Tenir hors de portée des enfants. Ne remplace pas l'avis d'un professionnel de santé.";

GG.PRODUCTS = [
  {
    id: "gel-douche-eclaircissant",
    name: "Gel douche éclaircissant 100 % naturel",
    category: "corps",
    price: 10000,
    variants: [
      { label: "Format standard", price: 10000 },   // contenance À COMPLÉTER
      { label: "500 ml", price: 12000 }               // prix vu à 12 000 FCFA : À CONFIRMER
    ],
    size: null,
    art: "bottle",
    featured: true,
    short: "Le gel douche qui lave tout en douceur et réveille l'éclat de votre peau.",
    description: "Une douche qui prend soin de vous : ce gel douche aux actifs naturels nettoie en douceur et laisse la peau fraîche, douce et lumineuse. Pensé pour toutes les carnations, pour elle comme pour lui ✨",
    benefits: [
      "Nettoie sans agresser",
      "Aide à révéler l'éclat naturel et à unifier l'aspect du teint",
      "Laisse la peau douce et parfumée",
      "Unisexe, pour toutes les carnations"
    ],
    ingredients: null,
    highlights: ["Curcuma", "Café", "Actifs naturels"],
    usage: null,
    skin: "Tous types de peau (à confirmer).",
    cautions: COMMON_CAUTIONS,
    pairWith: ["golden-veil", "beurre-corporel"]
  },
  {
    id: "golden-veil",
    name: "Golden Veil",
    category: "corps",
    price: 12000,
    size: null,
    art: "trio",
    featured: true,
    short: "Le trio corps : gel douche, gommage et beurre corporel fondant.",
    description: "Golden Veil, c'est le rituel corps complet : le gel douche nettoie, le gommage affine le grain de peau, le beurre corporel fondant enveloppe d'un voile doré de douceur. Votre peau n'a jamais été aussi belle à toucher 💛",
    benefits: [
      "3 gestes en 1 : nettoyer, exfolier, nourrir",
      "Peau douce, souple et lumineuse",
      "Un voile de confort qui dure",
      "Parfait en cadeau ou pour se faire plaisir"
    ],
    ingredients: null,
    highlights: ["Café", "Actifs naturels"],
    usage: null,
    skin: "Tous types de peau (à confirmer).",
    cautions: COMMON_CAUTIONS,
    pairWith: ["creme-visage-24k", "gel-douche-eclaircissant"]
  },
  {
    id: "creme-visage-24k",
    name: "Crème visage 24K Teint d'or",
    category: "visage",
    price: 8000,
    size: "50 g",
    art: "jar",
    featured: true,
    short: "La crème visage qui illumine le teint, signature Golden Glow.",
    description: "Notre crème visage 24K Teint d'or hydrate, adoucit et donne au visage un éclat chaleureux, comme une lumière dorée. À adopter matin et/ou soir dans votre routine ✨",
    benefits: [
      "Hydrate et adoucit la peau du visage",
      "Apporte un teint lumineux et d'apparence plus uniforme",
      "Texture confortable, agréable à appliquer",
      "Convient aux femmes et aux hommes"
    ],
    ingredients: null,
    highlights: ["Éclat doré 24K", "Actifs naturels"],
    usage: null,
    skin: "Tous types de peau (à confirmer).",
    cautions: COMMON_CAUTIONS,
    pairWith: ["reveclat-golden", "kit-glow-up"]
  },
  {
    id: "kit-glow-up",
    name: "Kit Glow Up",
    category: "kits",
    price: 10000,
    oldPrice: 15000,
    size: null,
    art: "kit",
    featured: true,
    short: "Le kit pour démarrer : 10 000 FCFA au lieu de 15 000 FCFA.",
    description: "Le Kit Glow Up réunit nos essentiels à prix doux pour lancer votre routine et révéler votre éclat. Une offre pensée pour découvrir Golden Glow en beauté 💛",
    benefits: [
      "5 000 FCFA d'économie sur le prix habituel",
      "L'idéal pour découvrir la marque",
      "Une routine simple à suivre",
      "Joli à offrir"
    ],
    ingredients: null,
    highlights: [],
    usage: null,
    composition: null,   // À COMPLÉTER : quels produits dans le kit ?
    skin: "Tous types de peau (à confirmer).",
    cautions: COMMON_CAUTIONS,
    pairWith: ["gel-douche-eclaircissant", "creme-visage-24k"]
  },
  {
    id: "golden-glow-ritual",
    name: "Golden Glow Ritual",
    category: "kits",
    price: null,
    size: null,
    art: "kit",
    featured: false,
    short: "Notre rituel complet, du visage au corps.",
    description: "Le Golden Glow Ritual, c'est la routine signature de la marque : plusieurs soins réunis pour prendre un vrai moment pour soi et révéler l'éclat naturel de votre peau. Composition et prix bientôt disponibles ✨",
    benefits: [
      "Une routine complète visage + corps",
      "Pensée pour toutes les carnations",
      "Prix avantageux par rapport aux produits à l'unité (à confirmer)"
    ],
    ingredients: null,
    highlights: [],
    usage: null,
    composition: null,   // À COMPLÉTER
    skin: "Tous types de peau (à confirmer).",
    cautions: COMMON_CAUTIONS,
    pairWith: ["kit-glow-up", "golden-veil"]
  },
  {
    id: "beurre-corporel",
    name: "Beurre corporel",
    category: "corps",
    price: null,         // PRIX À DÉFINIR
    size: "250 ml",
    art: "butter",
    featured: false,
    short: "Un beurre corporel onctueux qui nourrit et fait briller la peau.",
    description: "Un beurre corporel riche et fondant, qui nourrit la peau en profondeur et lui donne un joli fini lumineux. À appliquer après la douche, peau encore légèrement humide 💛",
    benefits: [
      "Nourrit et adoucit la peau",
      "Fini lumineux et confortable",
      "Texture fondante, facile à étaler",
      "Unisexe"
    ],
    ingredients: null,
    highlights: ["Actifs naturels"],
    usage: null,
    skin: "Tous types de peau, surtout les peaux sèches (à confirmer).",
    cautions: COMMON_CAUTIONS,
    pairWith: ["gel-douche-eclaircissant", "golden-veil"]
  },
  {
    id: "reveclat-golden",
    name: "Rév'éclat Golden",
    category: "visage",   // À CONFIRMER : visage ou corps ?
    price: null,          // PRIX À DÉFINIR
    size: null,
    art: "serum",
    featured: false,
    short: "Le soin qui réveille l'éclat de votre peau.",
    description: "Rév'éclat Golden : un soin pensé pour réveiller votre éclat et donner un coup de lumière à votre teint. Description détaillée bientôt disponible ✨",
    benefits: [
      "Donne un coup d'éclat à la peau",
      "S'intègre facilement à votre routine",
      "Unisexe"
    ],
    ingredients: null,
    highlights: [],
    usage: null,
    skin: "Tous types de peau (à confirmer).",
    cautions: COMMON_CAUTIONS,
    pairWith: ["creme-visage-24k", "kit-glow-up"]
  }
];

/* Libellés des catégories */
GG.CATEGORIES = [
  { id: "tous",   label: "Tout" },
  { id: "corps",  label: "Corps" },
  { id: "visage", label: "Visage" },
  { id: "kits",   label: "Kits" }
];
