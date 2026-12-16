import { defineConfig, type Template } from "tinacms";

// Adresse du site : "/tinkou" sur GitHub Pages, "" avec un nom de domaine (ex. tinkou.ch)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/tinkou";

const lien = { type: "string" as const, description: "Une page du site (ex. /contact/), un e-mail (mailto:info@tinkou.ch) ou une adresse web complète." };

// Réglages d'apparence communs à toutes les sections
const couleurs = [
  { value: "blanc", label: "Blanc" },
  { value: "sable-clair", label: "Sable clair" },
  { value: "sable", label: "Sable" },
  { value: "brun-clair", label: "Brun clair" },
  { value: "brun", label: "Brun" },
];
const apparence = [
  { type: "string" as const, name: "couleur_fond", label: "Couleur de fond", options: couleurs },
  { type: "string" as const, name: "alignement", label: "Alignement du texte et des boutons", description: "Vide = comme le reste du site (réglé dans Réglages)", options: [
    { value: "centre", label: "Centré" }, { value: "gauche", label: "À gauche" },
  ] },
  { type: "boolean" as const, name: "motif", label: "Motif de fleurs en transparence (dans les coins)" },
  { type: "string" as const, name: "taille_titre", label: "Taille du titre", options: [
    { value: "normal", label: "Normale" }, { value: "grand", label: "Très grand" }, { value: "petit", label: "Petit" },
  ] },
];
const styleBouton = [{ value: "plein", label: "Noir plein" }, { value: "contour", label: "Contour noir" }];
const boutons = [
  { type: "string" as const, name: "bouton_texte", label: "Texte du bouton" },
  { ...lien, name: "bouton_lien", label: "Lien du bouton" },
  { type: "string" as const, name: "bouton_style", label: "Style du bouton", options: styleBouton },
  { type: "string" as const, name: "bouton2_texte", label: "Texte du 2e bouton" },
  { ...lien, name: "bouton2_lien", label: "Lien du 2e bouton" },
  { type: "string" as const, name: "bouton2_style", label: "Style du 2e bouton", options: styleBouton },
];
const largeur = { type: "number" as const, name: "largeur_image", label: "Largeur de l'image (%)", description: "100 = taille normale. Dans une colonne centrée, jusqu’à 140 pour agrandir." };
const debut = (t: any) => (typeof t === "string" ? t : JSON.stringify(t || "")).replace(/[#*"{}\[\]]|\\n/g, " ").replace(/\s+/g, " ").trim().slice(0, 40);

const centre: Template = {
  name: "centre",
  label: "Colonne centrée (texte, image, texte, boutons)",
  ui: { itemProps: (i) => ({ label: "Colonne : " + (i?.titre || debut(i?.texte_haut) || debut(i?.texte) || "image") }), defaultItem: { texte: "Votre texte ici" } },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "rich-text", name: "texte_haut", label: "Texte au-dessus de l'image" },
    { type: "boolean", name: "centre_haut", label: "Centrer le texte au-dessus de l'image" },
    { type: "image", name: "image", label: "Image" },
    largeur,
    { type: "boolean", name: "manuscrit_actif", label: "Remplacer l'image par un titre écrit à la main (animé)", description: "Décochez pour revenir à l'image d'origine." },
    { type: "string", name: "titre_manuscrit", label: "Titre écrit à la main" },
    { type: "image", name: "image_manuscrit", label: "Dessin à gauche du titre écrit à la main" },
    { type: "string", name: "sous_titre_manuscrit", label: "Petit texte sous le titre écrit à la main" },
    { type: "rich-text", name: "texte", label: "Texte sous l'image" },
    ...boutons,
    ...apparence,
  ],
};

const texte: Template = {
  name: "texte",
  label: "Texte avec photo à côté",
  ui: { itemProps: (i) => ({ label: i?.titre || debut(i?.contenu) || "Texte" }), defaultItem: { titre: "Nouveau titre", contenu: "Votre texte ici" } },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "rich-text", name: "contenu", label: "Texte" },
    { type: "image", name: "image", label: "Photo" },
    { type: "boolean", name: "image_a_gauche", label: "Photo à gauche" },
    { type: "string", name: "disposition", label: "Disposition de la photo", options: [
      { value: "bord", label: "Bord à bord (moitié de l'écran)" }, { value: "encadree", label: "Encadrée (avec marges)" },
    ] },
    { ...largeur, description: "Pour une photo encadrée. 100 = toute la colonne" },
    { type: "boolean", name: "photo_entiere", label: "Photo entière (sans la recadrer, ex. affiche)" },
    ...boutons,
    ...apparence,
  ],
};

const galerie: Template = {
  name: "galerie",
  label: "Galerie de photos (mosaïque)",
  ui: { itemProps: (i) => ({ label: "Galerie : " + (i?.titre || "photos") }) },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "image", name: "photos", label: "Photos (faites glisser pour changer l'ordre)", list: true },
    ...apparence,
  ],
};

const espaces: Template = {
  name: "espaces",
  label: "Colonnes (cartes ou équipe)",
  ui: { itemProps: (i) => ({ label: "Colonnes : " + (i?.titre || "") }) },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "rich-text", name: "intro", label: "Introduction" },
    { type: "string", name: "style", label: "Style", options: [
      { value: "cartes", label: "Cartes de couleur (2 par ligne)" }, { value: "equipe", label: "Équipe : photos rondes (4 par ligne)" },
    ] },
    { type: "object", name: "elements", label: "Colonnes (faites glisser pour changer l'ordre)", list: true,
      ui: { itemProps: (i) => ({ label: i?.titre || debut(i?.texte) }) },
      fields: [
        { type: "string", name: "titre", label: "Titre (une ligne = un point)", ui: { component: "textarea" } },
        { type: "rich-text", name: "texte", label: "Texte" },
        { type: "image", name: "image", label: "Photo" },
        ...boutons,
      ] },
    { type: "string", name: "couleur_cartes", label: "Couleur des cartes", options: couleurs },
    ...apparence,
  ],
};

const liste: Template = {
  name: "liste",
  label: "Liste (texte + photo + bouton par ligne)",
  ui: { itemProps: (i) => ({ label: "Liste : " + debut(i?.intro) }) },
  fields: [
    { type: "rich-text", name: "intro", label: "Titre / introduction" },
    { type: "string", name: "disposition", label: "Disposition", options: [
      { value: "lignes", label: "Lignes : texte à gauche, photo et bouton à droite" }, { value: "empile", label: "Empilé : photo puis texte, en colonne" },
    ] },
    { type: "object", name: "elements", label: "Éléments (faites glisser pour changer l'ordre)", list: true,
      ui: { itemProps: (i) => ({ label: debut(i?.texte) }) },
      fields: [
        { type: "rich-text", name: "texte", label: "Texte" },
        { type: "image", name: "image", label: "Photo" },
        { type: "rich-text", name: "texte2", label: "Texte sous la photo" },
        ...boutons,
      ] },
    ...apparence,
  ],
};

const bandeau: Template = {
  name: "bandeau",
  label: "Bandeau (texte et bouton sur fond coloré)",
  ui: { itemProps: (i) => ({ label: "Bandeau : " + debut(i?.texte) }) },
  fields: [
    { type: "rich-text", name: "texte", label: "Texte" },
    ...boutons,
    ...apparence,
  ],
};

const temoignages: Template = {
  name: "temoignages",
  label: "Carrousel d'avis",
  ui: { itemProps: (i) => ({ label: "Carrousel : " + (i?.titre || debut(i?.avis?.[0]?.texte)) }) },
  fields: [
    { type: "string", name: "titre", label: "Titre (répété sur chaque avis)" },
    { type: "object", name: "avis", label: "Avis", list: true, ui: { itemProps: (i) => ({ label: debut(i?.texte) || "Avis" }) },
      fields: [{ type: "rich-text", name: "texte", label: "Texte" }] },
    ...apparence,
  ],
};

const integration: Template = {
  name: "integration",
  label: "Intégration (vidéo, Instagram, agenda Google, Jotform)",
  ui: { itemProps: (i) => ({ label: "Intégration : " + (i?.lien || "").replace(/^https?:\/\//, "").split("/")[0] }) },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "rich-text", name: "texte_haut", label: "Texte au-dessus" },
    { type: "string", name: "lien", label: "Adresse à intégrer", description: "Lien Vimeo/YouTube, publication Instagram, lien « embed » de Google Agenda, lien du formulaire Jotform…" },
    { type: "number", name: "ratio", label: "Proportion (hauteur en % de la largeur)", description: "Ex. 75 pour l'agenda, 56 pour une vidéo" },
    { type: "number", name: "hauteur", label: "Ou hauteur fixe en pixels", description: "Laisser vide pour utiliser la proportion" },
    { type: "number", name: "largeur_max", label: "Largeur maximale en pixels", description: "Vide = toute la largeur" },
    { type: "rich-text", name: "texte_bas", label: "Texte en dessous" },
    ...apparence,
  ],
};

const video: Template = {
  name: "video",
  label: "Vidéo (Vimeo ou YouTube)",
  ui: { itemProps: () => ({ label: "Vidéo" }) },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "string", name: "lien", label: "Lien de la vidéo", description: "Ex. https://vimeo.com/870365206" },
    { type: "boolean", name: "plein_ecran", label: "Pleine largeur, lecture automatique en boucle, sans boutons" },
    { type: "boolean", name: "sans_bouton_son", label: "Masquer le bouton « Activer le son »" },
    ...apparence,
  ],
};

const questionnaire: Template = {
  name: "questionnaire",
  label: "Formulaire en étapes (retour d'expérience)",
  ui: { itemProps: (i) => ({ label: "Formulaire : " + (i?.titre || "") }) },
  fields: [
    { type: "string", name: "taille", label: "Taille du formulaire", options: [{ value: "compact", label: "Compact" }, { value: "grand", label: "Grand" }] },
    { type: "string", name: "titre", label: "Titre" },
    { type: "rich-text", name: "intro", label: "Introduction" },
    { type: "object", name: "questions", label: "Questions (une par étape, faites glisser pour changer l'ordre)", list: true,
      ui: { itemProps: (i) => ({ label: i?.question }), defaultItem: { question: "Nouvelle question", type: "cases" } },
      fields: [
        { type: "string", name: "question", label: "Question" },
        { type: "string", name: "type", label: "Type de réponse", options: [
          { value: "cases", label: "Cases à cocher (plusieurs réponses)" },
          { value: "choix", label: "Choix unique" },
          { value: "note", label: "Note de 1 à 5 étoiles" },
          { value: "texte", label: "Texte libre (plusieurs lignes)" },
          { value: "ligne", label: "Texte court (nom…)" },
          { value: "email", label: "Adresse e-mail (vérifiée)" },
        ] },
        { type: "string", name: "options", label: "Choix proposés", list: true },
        { type: "boolean", name: "obligatoire", label: "Réponse obligatoire" },
      ] },
    { type: "string", name: "email_reception", label: "E-mail qui reçoit les réponses", description: "Au premier envoi, un e-mail de confirmation arrive à cette adresse : cliquer sur le lien pour activer. Vide = rien n'est envoyé (aperçu)." },
    { type: "string", name: "sujet_email", label: "Sujet de l'e-mail reçu" },
    { type: "string", name: "merci", label: "Message affiché après l'envoi", ui: { component: "textarea" } },
    { type: "string", name: "couleur_carte", label: "Couleur du cadre", options: couleurs },
    ...apparence,
  ],
};

export default defineConfig({
  branch: process.env.GITHUB_BRANCH || process.env.HEAD || "main",
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,
  build: { outputFolder: "admin", publicFolder: "public", basePath: basePath.replace(/^\//, "") },
  media: { tina: { mediaRoot: "uploads", publicFolder: "public" } },
  schema: {
    collections: [
      {
        name: "page",
        label: "Pages",
        path: "content/pages",
        format: "md",
        ui: {
          router: ({ document }) => { const p = document._sys.breadcrumbs.join("/"); return p === "accueil" ? `${basePath}/` : `${basePath}/${p}/`; },
        },
        fields: [
          { type: "string", name: "title", label: "Titre (onglet du navigateur)", isTitle: true, required: true },
          { type: "string", name: "description", label: "Description pour Google", ui: { component: "textarea" } },
          { type: "object", name: "sections", label: "Sections (faites glisser pour changer l'ordre)", list: true, templates: [centre, texte, espaces, liste, galerie, temoignages, integration, video, bandeau, questionnaire] },
        ],
      },
      {
        name: "reglages",
        label: "Réglages du site",
        path: "content/reglages",
        format: "json",
        ui: { allowedActions: { create: false, delete: false }, router: () => `${basePath}/` },
        fields: [
          { type: "string", name: "nom", label: "Nom", required: true },
          { type: "image", name: "logo", label: "Logo" },
          { type: "image", name: "logo_droite", label: "Logo en haut à droite (toutes les pages)" },
          { type: "object", name: "menu", label: "Menu", list: true, ui: { itemProps: (i) => ({ label: i?.texte }) }, fields: [
            { type: "string", name: "texte", label: "Texte" },
            { type: "string", name: "lien", label: "Lien" },
            { type: "object", name: "sous_menu", label: "Sous-menu", list: true, ui: { itemProps: (i) => ({ label: i?.texte }) }, fields: [
              { type: "string", name: "texte", label: "Texte" },
              { type: "string", name: "lien", label: "Lien" },
              { type: "object", name: "sous_menu", label: "Sous-sous-menu", list: true, ui: { itemProps: (i) => ({ label: i?.texte }) }, fields: [
                { type: "string", name: "texte", label: "Texte" },
                { type: "string", name: "lien", label: "Lien" },
              ] },
            ] },
          ] },
          { type: "string", name: "adresse", label: "Adresse" },
          { type: "string", name: "telephone", label: "Téléphone" },
          { type: "string", name: "email", label: "E-mail" },
          { type: "string", name: "instagram", label: "Lien Instagram" },
          { type: "string", name: "facebook", label: "Lien Facebook" },
          { type: "object", name: "couleurs", label: "Couleurs du site", fields: [
            { type: "string", name: "texte", label: "Texte", ui: { component: "color" } },
            { type: "string", name: "boutons", label: "Boutons et liens", ui: { component: "color" } },
            { type: "string", name: "sable_clair", label: "Sable clair", ui: { component: "color" } },
            { type: "string", name: "sable", label: "Sable", ui: { component: "color" } },
            { type: "string", name: "brun_clair", label: "Brun clair", ui: { component: "color" } },
            { type: "string", name: "brun", label: "Brun", ui: { component: "color" } },
            { type: "string", name: "menu_deroulant", label: "Fond des menus déroulants", ui: { component: "color" } },
          ] },
          { type: "string", name: "alignement", label: "Alignement des textes et boutons sur tout le site", description: "Chaque section peut aussi avoir son propre alignement.", options: [
            { value: "centre", label: "Centré" }, { value: "gauche", label: "À gauche" },
          ] },
          { type: "boolean", name: "motif_pied", label: "Motif de fleurs dans le pied de page" },
          { type: "boolean", name: "mention_demo", label: "Afficher le bandeau « aperçu »" },
        ],
      },
    ],
  },
});
