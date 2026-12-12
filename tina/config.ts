import { defineConfig, type Template } from "tinacms";

// Adresse du site : "/tinkou" sur GitHub Pages, "" avec un nom de domaine (ex. tinkou.ch)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/tinkou";

const lien = { type: "string" as const, description: "Une page du site (ex. /contact/), un e-mail (mailto:info@tinkou.ch) ou une adresse web complète." };


// Réglages d'apparence communs à toutes les sections
const couleurs = [
  { value: "blanc", label: "Blanc" },
  { value: "sable-clair", label: "Sable clair" },
  { value: "sable", label: "Sable" },
  { value: "brun", label: "Brun" },
];
const apparence = [
  { type: "string" as const, name: "couleur_fond", label: "Couleur de fond", options: couleurs },
  { type: "string" as const, name: "taille_titre", label: "Taille du titre", options: [
    { value: "normal", label: "Normale" }, { value: "grand", label: "Très grand" }, { value: "petit", label: "Petit" },
  ] },
];
const centrer = { type: "boolean" as const, name: "centre", label: "Centrer le texte" };
const boutons = [
  { type: "string" as const, name: "bouton_texte", label: "Texte du bouton" },
  { ...lien, name: "bouton_lien", label: "Lien du bouton" },
  { type: "string" as const, name: "bouton2_texte", label: "Texte du 2e bouton" },
  { ...lien, name: "bouton2_lien", label: "Lien du 2e bouton" },
];

const centre: Template = {
  name: "centre",
  label: "Image et texte centrés",
  ui: { itemProps: (i) => ({ label: "Centré : " + (i?.titre || "logo / texte") }), defaultItem: { texte: "Votre texte ici" } },
  fields: [
    { type: "image", name: "image", label: "Image" },
    { type: "number", name: "largeur_image", label: "Largeur de l'image (%)", description: "100 = toute la largeur" },
    { type: "string", name: "titre", label: "Titre" },
    { type: "rich-text", name: "texte", label: "Texte" },
    ...boutons,
    ...apparence,
  ],
};

const texte: Template = {
  name: "texte",
  label: "Texte avec photo à côté",
  ui: { itemProps: (i) => ({ label: i?.titre || "Texte" }), defaultItem: { titre: "Nouveau titre", contenu: "Votre texte ici" } },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "rich-text", name: "contenu", label: "Texte" },
    { type: "image", name: "image", label: "Photo" },
    { type: "boolean", name: "image_a_gauche", label: "Photo à gauche" },
    { type: "boolean", name: "photo_entiere", label: "Photo entière (sans la recadrer, ex. affiche)" },
    ...boutons,
    centrer,
    ...apparence,
  ],
};

const galerie: Template = {
  name: "galerie",
  label: "Galerie de photos",
  ui: { itemProps: (i) => ({ label: "Galerie : " + (i?.titre || "photos") }) },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "image", name: "photos", label: "Photos (faites glisser pour changer l'ordre)", list: true },
    ...apparence,
  ],
};

const espaces: Template = {
  name: "espaces",
  label: "Cartes côte à côte",
  ui: { itemProps: (i) => ({ label: "Cartes : " + (i?.titre || "") }) },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "rich-text", name: "intro", label: "Introduction" },
    { type: "object", name: "elements", label: "Cartes (faites glisser pour changer l'ordre)", list: true,
      ui: { itemProps: (i) => ({ label: i?.titre }) },
      fields: [
        { type: "string", name: "titre", label: "Titre (une ligne = un point)", ui: { component: "textarea" } },
        { type: "rich-text", name: "texte", label: "Texte" },
        { type: "image", name: "image", label: "Photo" },
        { type: "string", name: "bouton_texte", label: "Texte du bouton" },
        { ...lien, name: "bouton_lien", label: "Lien du bouton" },
      ] },
    { type: "string", name: "couleur_cartes", label: "Couleur des cartes", options: couleurs },
    ...apparence,
  ],
};

const temoignages: Template = {
  name: "temoignages",
  label: "Avis (défilants)",
  ui: { itemProps: (i) => ({ label: "Avis : " + (i?.titre || "") }) },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "object", name: "avis", label: "Avis", list: true, ui: { itemProps: (i) => ({ label: (typeof i?.texte === "string" ? i.texte : "Avis").slice(0, 40) }) },
      fields: [{ type: "rich-text", name: "texte", label: "Texte" }] },
    { type: "string", name: "couleur_carte", label: "Couleur du cadre des avis", options: couleurs },
    ...apparence,
  ],
};

const integration: Template = {
  name: "integration",
  label: "Intégration (vidéo, agenda Google, formulaire Jotform, carte)",
  ui: { itemProps: (i) => ({ label: "Intégration : " + (i?.lien || "").replace(/^https?:\/\//, "").split("/")[0] }) },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "string", name: "lien", label: "Adresse à intégrer", description: "Lien Vimeo/YouTube, lien « embed » de Google Agenda, lien du formulaire Jotform…" },
    { type: "number", name: "hauteur", label: "Hauteur en pixels (agenda, formulaire)", description: "Laisser vide pour la valeur par défaut" },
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
    ...apparence,
  ],
};

const questionnaire: Template = {
  name: "questionnaire",
  label: "Formulaire en étapes (retour d'expérience)",
  ui: { itemProps: (i) => ({ label: "Formulaire : " + (i?.titre || "") }) },
  fields: [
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
          { value: "ligne", label: "Texte court (nom, e-mail…)" },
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
          { type: "object", name: "sections", label: "Sections (faites glisser pour changer l'ordre)", list: true, templates: [centre, texte, espaces, galerie, temoignages, integration, video, questionnaire] },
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
            { type: "string", name: "brun", label: "Brun", ui: { component: "color" } },
            { type: "string", name: "menu_deroulant", label: "Fond des menus déroulants", ui: { component: "color" } },
          ] },
          { type: "boolean", name: "mention_demo", label: "Afficher le bandeau « aperçu »" },
        ],
      },
    ],
  },
});
