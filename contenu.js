/* ==========================================================
   CONTENU DU SITE DE MARIANNE BUTERIN
   ----------------------------------------------------------
   C'est le SEUL fichier à modifier pour changer le site.
   Ouvre-le avec un éditeur de texte (TextEdit sur Mac en
   « format texte », Bloc-notes sur PC, ou VS Code).

   Règles importantes :
   - garde les guillemets "..." autour de chaque texte ;
   - garde la virgule à la fin de chaque ligne / bloc ;
   - pour une apostrophe dans un texte, écris-la normalement : "l'atelier".
   Le guide complet est dans le fichier LISEZ-MOI.txt
   ========================================================== */

const INFOS = {
  nom: "Marianne Buterin",
  sousTitre: "Réalisation & Set Design",
  instagram: "https://www.instagram.com/marianne.btr/",
  email: "marianne.buterin@gmail.com",
};

/* ---------- À PROPOS ----------
   texte : un paragraphe par ligne, entre guillemets.
   C'est la 2e version écrite par Marianne (centrée sur la réalisation).
   La 1re version (centrée sur la déco) est juste en dessous, dans TEXTE_VERSION_DECO :
   pour l'utiliser, remplace  texte: [ ... ],  par  texte: TEXTE_VERSION_DECO,
   univers : les images du collage, sous la forme "dossier/photo".
   Chaque image renvoie vers son projet. 9 images maximum.        */
const TEXTE_VERSION_DECO = [
  "J'aime créer des univers qui racontent quelque chose et donner une identité aux espaces que j'imagine.",
  "Ce qui me plaît dans la décoration, c'est de travailler autour des matières, des couleurs, des objets et de tous ces petits détails qui donnent une âme à un décor.",
  "Je m'inspire beaucoup du cinéma, de la photographie et de ce qui m'entoure pour créer des atmosphères qui me ressemblent, tout en m'adaptant à chaque projet et à son histoire.",
  "La réalisation me permet de prolonger cette envie de raconter : travailler l'image, l'atmosphère et la mise en scène pour donner vie aux univers que j'imagine.",
];
const A_PROPOS = {
  titre: "À propos",
  texte: [
    "J'aime imaginer et réaliser des univers qui racontent quelque chose, donner vie à des idées à travers l'image, l'atmosphère et la mise en scène.",
    "Ce qui m'attire dans la réalisation, c'est la possibilité de construire un univers dans son ensemble, de penser chaque détail pour servir une histoire, une intention ou une émotion.",
    "La décoration s'inscrit naturellement dans cette démarche : travailler les matières, les couleurs, les objets et les espaces pour donner une identité à un décor.",
    "Je m'inspire beaucoup du cinéma, de la photographie et de ce qui m'entoure pour créer des atmosphères singulières, tout en m'adaptant à chaque projet, à son histoire et à ce qu'il cherche à raconter.",
  ],
  univers: [
    "trash/2.jpg",
    "dentelles/1.jpg",
    "etoile-montante/5.jpg",
    "vivienne/3.jpg",
    "bagarre/1.jpg",                 // 5e = la photo au centre du collage
    "anatheme/1.jpg",
    "joyce/2.jpg",
    "theo-juice/2.jpg",
    "kam-cosmetic/1.jpg",
  ],
};

/* ---------- VERSION ANGLAISE ----------
   Le bouton EN / FR en haut du site bascule la langue.
   À gauche le texte français EXACT (tel qu'il est écrit ailleurs dans ce fichier),
   à droite sa traduction anglaise. Si un texte n'est pas dans cette liste,
   il reste en français dans la version anglaise.
   Les titres des projets et les noms des personnes ne sont pas traduits.     */
const ANGLAIS = {
  // sous-titre et à propos
  "Réalisation & Set Design": "Directing & Set Design",
  // À propos, version réalisation (celle affichée)
  "J'aime imaginer et réaliser des univers qui racontent quelque chose, donner vie à des idées à travers l'image, l'atmosphère et la mise en scène.":
    "I love imagining and directing worlds that tell a story, bringing ideas to life through image, atmosphere and staging.",
  "Ce qui m'attire dans la réalisation, c'est la possibilité de construire un univers dans son ensemble, de penser chaque détail pour servir une histoire, une intention ou une émotion.":
    "What draws me to directing is the chance to build a whole world, thinking through every detail to serve a story, an intention or an emotion.",
  "La décoration s'inscrit naturellement dans cette démarche : travailler les matières, les couleurs, les objets et les espaces pour donner une identité à un décor.":
    "Set design is a natural part of this approach: working with textures, colours, objects and spaces to give a set its own identity.",
  "Je m'inspire beaucoup du cinéma, de la photographie et de ce qui m'entoure pour créer des atmosphères singulières, tout en m'adaptant à chaque projet, à son histoire et à ce qu'il cherche à raconter.":
    "I draw a lot of inspiration from cinema, photography and the world around me to create distinctive atmospheres, while adapting to each project, its story and what it is trying to say.",
  // À propos, version déco (si on l'utilise)
  "J'aime créer des univers qui racontent quelque chose et donner une identité aux espaces que j'imagine.":
    "I love creating worlds that tell a story and giving an identity to the spaces I imagine.",
  "Ce qui me plaît dans la décoration, c'est de travailler autour des matières, des couleurs, des objets et de tous ces petits détails qui donnent une âme à un décor.":
    "What I love about set design is working with textures, colours, objects and all the small details that give a set its soul.",
  "Je m'inspire beaucoup du cinéma, de la photographie et de ce qui m'entoure pour créer des atmosphères qui me ressemblent, tout en m'adaptant à chaque projet et à son histoire.":
    "I draw a lot of inspiration from cinema, photography and the world around me to create atmospheres that feel like me, while adapting to each project and its story.",
  "La réalisation me permet de prolonger cette envie de raconter : travailler l'image, l'atmosphère et la mise en scène pour donner vie aux univers que j'imagine.":
    "Directing lets me take this urge to tell stories further: working on image, atmosphere and staging to bring the worlds I imagine to life.",

  // catégories (« (catégorie) » distingue le menu du poste dans les crédits)
  "Réalisation (catégorie)": "Directing",
  "Réalisation": "Director",
  "Clips": "Music videos",
  "Courts métrages": "Short films",
  "Pub": "Commercials",
  "Shootings": "Photo shoots",
  "Mes films, de l'écriture visuelle au décor.": "My films, from visual writing to set design.",
  "Les clips et visualizers sur lesquels j'ai conçu la déco et les accessoires.": "Music videos and visualizers for which I designed the sets and props.",
  "Les fictions sur lesquelles j'ai conçu la déco et les accessoires.": "Fiction films for which I designed the sets and props.",
  "Films publicitaires.": "Commercials.",
  "Direction artistique et set design pour la photo.": "Art direction and set design for photography.",

  // formats
  "Film et série photo": "Film & photo series",
  "Film": "Film",
  "Clip": "Music video",
  "Visualizer": "Visualizer",
  "Court métrage": "Short film",
  "Shooting": "Photo shoot",
  "Polaroïds": "Polaroids",
  "Polaroïd": "Polaroid",
  "Photographie et direction artistique": "Photography & art direction",
  "Des instants pris sur le vif, au polaroïd.": "Moments caught on the spot, on Polaroid.",
  "Stop motion / Court métrage": "Stop motion / Short film",
  "Directrice artistique": "Art director",
  "Nail art": "Nail art",

  // rôles et postes (crédits)
  "Réalisation, création et décor": "Director, creator & set design",
  "Réalisation et décor": "Director & set design",
  "Réalisation vidéo": "Video director",
  "Réalisation et image": "Director & cinematography",
  "Création": "Creation",
  "Photographie": "Photography",
  "Cheffe déco": "Production designer",
  "Cheffes déco": "Production designers",
  "Cheffe déco et accessoiriste": "Production designer & props master",
  "Cheffe accessoiriste": "Props master",
  "Assistante déco": "Art department assistant",
  "Assistantes déco": "Art department assistants",
  "Assistants déco": "Art department assistants",
  "1er assistant déco": "First art department assistant",
  "Assistante déco et accessoires": "Set & props assistant",
  "Assistant déco et accessoires": "Set & props assistant",
  "Chef opérateur": "Director of photography",
  "Cheffe opératrice": "Director of photography",
  "Réalisatrice": "Director",
  "Décor": "Set design",
  "Déco": "Set design",
  "Maquillage": "Make-up",
  "Artiste": "Artist",
  "Direction artistique": "Art direction",
  "Direction artistique et déco": "Art direction & set design",
  "Stylisme": "Styling",
  "Production": "Production",
};

/* ---------- CATÉGORIES (le menu en haut) ----------
   id : nom technique, sans accent ni espace (ne pas changer s'il est déjà utilisé)
   nom : ce qui s'affiche dans le menu
   intro : la phrase sous le titre de la page catégorie            */
const CATEGORIES = [
  { id: "realisation", nom: "Réalisation", intro: "Mes films, de l'écriture visuelle au décor." },
  { id: "clips", nom: "Clips", intro: "Les clips et visualizers sur lesquels j'ai conçu la déco et les accessoires." },
  { id: "courts-metrages", nom: "Courts métrages", intro: "Les fictions sur lesquelles j'ai conçu la déco et les accessoires." },
  { id: "pub", nom: "Pub", intro: "Films publicitaires." },
  { id: "shootings", nom: "Shootings", intro: "Direction artistique et set design pour la photo." },
  { id: "polaroids", nom: "Polaroïds", intro: "Des instants pris sur le vif, au polaroïd." },
];

/* ---------- PROJETS ----------
   Un bloc { ... } par projet. L'ordre ici = l'ordre sur le site.
   dossier    : nom du dossier dans « photos/ » (sans accent ni espace)
   categorie  : un des id ci-dessus (realisation, clips, courts-metrages, pub, shootings)
   photos     : les fichiers du dossier, dans l'ordre d'affichage
   couverture : la photo qui représente le projet (facultatif, sinon la 1re)
   video      : un fichier .mp4 dans le même dossier (facultatif)
   extrait    : petite vidéo muette qui tourne sur l'accueil (facultatif)
   credits    : ["Poste", "Nom"], un par ligne
   Un projet sans « photos » apparaît quand même, avec ses crédits.        */
const PROJETS = [
  {
    dossier: "trash",
    titre: "TRASH",
    categorie: "realisation",
    format: "Film et série photo",
    role: "Réalisation, création et décor",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg"],
    couverture: "3.jpg",
    video: "film.mp4",
    extrait: "extrait.mp4",
    credits: [
      ["Réalisation vidéo", "Marianne Buterin"],
      ["Création", "Marianne Buterin, Elina Appadoo"],
      ["Photographie", "Elina Appadoo"],
      ["Cheffe déco", "Marianne Buterin"],
      ["Assistante déco", "Elisabeth Aubry"],
    ],
  },
  {
    dossier: "cheval-rouge",
    titre: "Cheval rouge",
    categorie: "realisation",
    format: "Court métrage",
    role: "Réalisation et décor",
    photos: ["2.jpg", "3.jpg", "4.jpg", "1.jpg"],   // 1.jpg en dernier : c'est la même image que la vignette de la vidéo
    couverture: "couverture.jpg",
    video: "film.mp4",
    extrait: "extrait.mp4",
    credits: [
      ["Réalisation", "Marianne Buterin"],
      ["Chef opérateur", "Jade Chaimovitch"],
      ["Décor", "Marianne Buterin"],
    ],
  },
  {
    dossier: "etoile-montante",
    titre: "Étoile montante",
    categorie: "realisation",
    format: "Court métrage",
    role: "Réalisation",
    photos: ["5.jpg", "6.jpg", "7.jpg"],
    couverture: "5.jpg",
    credits: [
      ["Réalisation", "Marianne Buterin"],
      ["Chef opérateur", "Milo Mendelson"],
      ["Cheffe déco", "Abigaelle Lucht"],
      ["1er assistant déco", "Vanille Vassent"],
    ],
  },
  {
    dossier: "dentelles",
    titre: "Dentelles",
    categorie: "realisation",
    format: "Court métrage",
    role: "Réalisation et décor",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"],
    couverture: "1.jpg",
    video: "film.mp4",                // d'après « MARIANNE MASTER.MOV »
    extrait: "extrait.mp4",
    credits: [
      ["Réalisation", "Marianne Buterin"],
      ["Chef opérateur", "Enzo Sayag"],
      ["Cheffe déco", "Marianne Buterin"],
      ["Assistante déco", "Chloé Ramperlbeg"],
      ["Maquillage", "Lili-rose Blondeau-Massip"],
    ],
  },
  {
    dossier: "anatheme",
    titre: "Anathome",
    categorie: "realisation",
    format: "Stop motion / Court métrage",
    role: "Réalisation et décor",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"],
    couverture: "2.jpg",
    video: "film.mp4",
    credits: [
      ["Réalisation et décor", "Marianne Buterin"],
      ["Chef opérateur", "Clement Jurkew"],
    ],
  },
  {
    dossier: "a14",
    titre: "A14 – Diptych",
    categorie: "clips",
    format: "Clip",
    artiste: "AL'4",
    role: "Cheffe déco",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg"],
    couverture: "4.jpg",
    credits: [
      ["Artiste", "AL'4"],
      ["Réalisation", "Alice Denyse"],
      ["Directrice artistique", "Aleksa Haluszczak"],
      ["Chef opérateur", "Milo Mendelson"],
      ["Cheffe déco", "Marianne Buterin"],
      ["1er assistant déco", "Vanille Vassent"],
      ["Assistantes déco", "Sheena Campoucy, Opale Dayan"],
    ],
  },
  {
    dossier: "melusine",
    titre: "Mélusine",
    categorie: "clips",
    role: "Cheffe déco",
    credits: [
      ["Réalisation", "Pauline Hagen"],
      ["Chef opérateur", "Milo Mendelson"],
      ["Cheffe déco", "Marianne Buterin"],
    ],
  },
  {
    dossier: "shut-down-and-forget",
    titre: "Shut Down and Forget",
    categorie: "clips",
    format: "Clip",
    artiste: "Amber",
    role: "Cheffe déco et accessoiriste",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"],
    couverture: "1.jpg",
    video: "film.mp4",
    credits: [
      ["Artiste", "Amber"],
      ["Réalisation", "Celia Barona Bonet"],
      ["Cheffe opératrice", "Eugenie Catry"],
      ["Cheffe déco et accessoiriste", "Marianne Buterin"],
      ["Assistante déco et accessoires", "Sheena Campoucy"],
    ],
  },
  {
    dossier: "visualizer-elisa",       // visualizer réalisé par Elisa Grosman (≠ Visualizer Elina)
    titre: "Visualizer Delianna",
    categorie: "clips",
    format: "Visualizer",
    role: "Cheffe déco",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg"],
    couverture: "2.jpg",
    credits: [
      ["Réalisation", "Elisa Grosman"],
      ["Chef opérateur", "Remy Badout"],
      ["Cheffe déco", "Marianne Buterin"],
    ],
  },
  {
    dossier: "visualizer-elina",       // visualizer réalisé par Elina Appadoo (≠ Visualizer Delianna)
    titre: "Visualizer Elina",
    categorie: "clips",
    format: "Visualizer",
    artiste: "Maeva Fisher",
    role: "Cheffe déco",
    photos: ["3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "1.jpg", "2.jpg"],
    couverture: "3.jpg",
    video: "film.mp4",                // montage : 5 secondes de chacun des 8 clips (originaux dans « VIZUALIZER Elina »)
    extrait: "extrait.mp4",
    credits: [
      ["Artiste", "Maeva Fisher"],
      ["Réalisation", "Elina Appadoo"],
      ["Chef opérateur", "Arthur Blaisa"],
      ["Cheffe déco", "Marianne Buterin"],
    ],
  },
  {
    dossier: "bad-birthday",
    titre: "Bad Birthday",
    categorie: "courts-metrages",
    format: "Court métrage",
    role: "Cheffe déco",
    photos: ["5.jpg", "1.jpg", "2.jpg", "3.jpg", "4.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg"],
    couverture: "5.jpg",
    video: "film.mp4",                // les 3 vidéos « still 1, 2, 3 » mises bout à bout
    extrait: "extrait.mp4",
    credits: [
      ["Production", "LeCoeurProd"],
      ["Réalisation", "Sam Aubin"],
      ["Chef opérateur", "Robin Marchiset"],
      ["Cheffe déco", "Marianne Buterin"],
      ["Cheffe accessoiriste", "Noemie Lemarchand"],
      ["Assistantes déco", "Vanille Vassent, Sheena Campoucy"],
    ],
  },
  {
    dossier: "problems",
    titre: "Problems",
    categorie: "clips",
    format: "Clip",
    role: "Cheffe déco",
    photos: ["1.jpg", "2.jpg", "3.jpg"],
    couverture: "3.jpg",
    video: "film.mp4",
    credits: [
      ["Réalisation", "Sam Aubin"],
      ["Chef opérateur", "Robin Marchiset"],
      ["Cheffe déco", "Marianne Buterin"],
      ["Assistants déco", "Noé Auvinet Alfonso, Luca Falq"],
    ],
  },
  {
    dossier: "la-belle-est-la-bete",
    titre: "La Belle est la Bête",
    categorie: "courts-metrages",
    format: "Court métrage",
    role: "Cheffe déco et accessoiriste",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"],
    couverture: "4.jpg",
    credits: [
      ["Réalisation", "Benjamin Cotte"],
      ["Chef opérateur", "Tom Remaud"],
      ["Cheffe déco et accessoiriste", "Marianne Buterin"],
      ["Assistante déco et accessoires", "Sheena Campoucy"],
    ],
  },
  {
    dossier: "fractale",
    titre: "Fractale",
    categorie: "courts-metrages",
    format: "Court métrage",
    role: "Cheffe déco et accessoiriste",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg"],
    couverture: "3.jpg",
    credits: [
      ["Réalisation", "Benjamin Cotte"],
      ["Chef opérateur", "Tom Remaud"],
      ["Cheffe déco et accessoiriste", "Marianne Buterin"],
      ["Assistant déco et accessoires", "Noé Auvinet"],
    ],
  },
  {
    dossier: "rouge-rage",
    titre: "Rouge Rage",
    categorie: "courts-metrages",
    format: "Court métrage",
    role: "Cheffe déco",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"],
    couverture: "3.jpg",
    video: "film.mp4",
    credits: [
      ["Réalisation et image", "Milo Mendelson"],
      ["Cheffe déco", "Marianne Buterin"],
      ["Assistante déco", "Elisabeth Aubry"],
    ],
  },
  {
    dossier: "the-foodcourt",
    titre: "The Foodcourt",
    categorie: "clips",
    format: "Clip",
    role: "Cheffe déco",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"],
    couverture: "2.jpg",
    credits: [
      ["Réalisation", "Jacques Lalileche"],
      ["Chef opérateur", "Antoine Verin"],
      ["Cheffe déco", "Marianne Buterin"],
      ["Assistante déco", "Abigaelle Lucht"],
    ],
  },
  {
    dossier: "interieur-nuit",
    titre: "Intérieur nuit",
    categorie: "courts-metrages",
    format: "Court métrage",
    role: "",                         // ← à compléter quand on aura les noms (ex. "Cheffe déco")
    photos: ["3.jpg", "1.jpg", "2.jpg", "4.jpg", "5.jpg", "6.jpg"],
    couverture: "3.jpg",
    credits: [
      // ← noms à compléter :
      // ["Réalisatrice", "Nom"],
      // ["Cheffe opératrice", "Nom"],
      // ["Cheffes déco", "Marianne Buterin, Nom"],
    ],
  },
  {
    dossier: "a-fleur-de-peau",
    titre: "À fleur de peau",
    categorie: "courts-metrages",
    format: "Court métrage",
    role: "Cheffe accessoiriste",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg"],
    couverture: "12.jpg",
    credits: [
      ["Réalisation", "Joey Gabioud"],
      ["Chef opérateur", "Loévenn Gautier"],
      ["Cheffe déco", "Vanille Vassent"],
      ["Cheffe accessoiriste", "Marianne Buterin"],
    ],
  },
  {
    dossier: "kam-cosmetic",
    titre: "Kam Cosmetic",
    categorie: "pub",
    format: "Pub",
    role: "Assistante déco",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg"],
    couverture: "5.jpg",
    credits: [
      ["Production", "Kairos"],
      ["Réalisation", "Darius Salimi"],
      ["Cheffe déco", "Abigaelle Lucht"],
      ["Assistante déco", "Marianne Buterin"],
    ],
  },
  {
    dossier: "piece-of-cake",
    titre: "Piece of Cake",
    categorie: "shootings",
    role: "Direction artistique et déco",
    credits: [
      ["Direction artistique et déco", "Marianne Buterin, Zoé Richard Delmas"],
      ["Photographie", "Lisa Miquet"],
      ["Nail art", "Carla Magnani"],
    ],
  },
  {
    dossier: "curated-chaos",
    titre: "Curated Chaos",
    categorie: "shootings",
    format: "Shooting",
    role: "Assistante déco",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg"],
    couverture: "7.jpg",
    credits: [
      ["Direction artistique et déco", "Zoé Richard Delmas"],
      ["Assistante déco", "Marianne Buterin"],
    ],
  },
  {
    dossier: "vivienne",
    titre: "Vivienne",
    categorie: "shootings",
    format: "Shooting",
    role: "Direction artistique et déco",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"],
    couverture: "2.jpg",
    credits: [
      ["Direction artistique et déco", "Marianne Buterin"],
      ["Photographie", "Anaëlle Cherreau"],
      ["Maquillage", "Lili-rose Blondeau-Massip"],
    ],
  },
  {
    dossier: "theo-juice",
    titre: "Théo Juice",
    categorie: "shootings",
    format: "Shooting",
    role: "Déco",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg"],
    couverture: "1.jpg",
    credits: [
      ["Direction artistique", "Manon Moreau, Romain Manciot"],
      ["Photographie", "Romain Manciot"],
      ["Stylisme", "Manon Moreau"],
      ["Déco", "Marianne Buterin, Zoé Richard Delmas"],
    ],
  },
  {
    dossier: "joyce",
    titre: "Joyce",
    categorie: "shootings",
    format: "Shooting",
    role: "Déco",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg"],
    couverture: "1.jpg",
    credits: [
      ["Photographie", "Joyce"],
      ["Déco", "Marianne Buterin, Zoé Richard Delmas"],
    ],
  },
  {
    dossier: "bagarre",
    titre: "Bagarre",
    categorie: "shootings",
    format: "Shooting",
    role: "Cheffe déco",
    photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"],
    couverture: "1.jpg",
    credits: [
      ["Production", "Bagarre"],
      ["Cheffes déco", "Marianne Buterin, Zoé Richard Delmas"],
    ],
  },
  {
    dossier: "alice",
    titre: "Alice",
    categorie: "polaroids",
    format: "Polaroïd",
    role: "Photographie et direction artistique",
    photos: ["1.webp"],
    couverture: "1.webp",
    credits: [
      ["Photographie", "Marianne Buterin"],
      ["Direction artistique", "Marianne Buterin"],
    ],
  },
];

/* ---------- PAGE DE GARDE : LES IMAGES QUI DÉFILENT EN GRAND ----------
   [ "dossier du projet", "photo" ]            → une image plein écran
   [ "dossier du projet", "photo", "photo" ]   → deux images côte à côte
   (pratique pour les photos verticales comme Anathome)
   Utilise des images de bonne qualité (1600 px de large minimum) :
   elles s'affichent en très grand.                                    */
const ACCUEIL = [
  ["theo-juice", "3.jpg"],
  ["bagarre", "1.jpg"],
  ["trash", "3.jpg"],
  ["anatheme", "1.jpg", "5.jpg"],
  ["vivienne", "3.jpg"],
  ["kam-cosmetic", "5.jpg"],
];
