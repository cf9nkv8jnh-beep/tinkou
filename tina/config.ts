import { defineConfig, type Template } from "tinacms";

// Adresse du site : "/tinkou" sur GitHub Pages, "" avec un nom de domaine (ex. tinkou.ch)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/tinkou";

const lien = { type: "string" as const, description: "Une page du site (ex. /contact/), un e-mail (mailto:info@tinkou.ch) ou une adresse web complète." };

const centre: Template = {
  name: "centre",
  label: "Image et texte centrés",
  ui: { itemProps: (i) => ({ label: "Centré : " + (i?.titre || "logo / texte") }), defaultItem: { texte: "Votre texte ici" } },
  fields: [
    { type: "image", name: "image", label: "Image" },
    { type: "number", name: "largeur_image", label: "Largeur de l'image (%)", description: "100 = toute la largeur" },
    { type: "string", name: "titre", label: "Titre" },
    { type: "rich-text", name: "texte", label: "Texte" },
    { type: "boolean", name: "fond_colore", label: "Fond sable" },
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
    { type: "string", name: "bouton_texte", label: "Texte du bouton" },
    { ...lien, name: "bouton_lien", label: "Lien du bouton" },
    { type: "string", name: "bouton2_texte", label: "Texte du 2e bouton" },
    { ...lien, name: "bouton2_lien", label: "Lien du 2e bouton" },
    { type: "boolean", name: "fond_colore", label: "Fond sable" },
  ],
};

const galerie: Template = {
  name: "galerie",
  label: "Galerie de photos",
  ui: { itemProps: (i) => ({ label: "Galerie : " + (i?.titre || "photos") }) },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "image", name: "photos", label: "Photos (faites glisser pour changer l'ordre)", list: true },
    { type: "boolean", name: "fond_colore", label: "Fond sable" },
  ],
};

const video: Template = {
  name: "video",
  label: "Vidéo (Vimeo ou YouTube)",
  ui: { itemProps: () => ({ label: "Vidéo" }) },
  fields: [
    { type: "string", name: "titre", label: "Titre" },
    { type: "string", name: "lien", label: "Lien de la vidéo", description: "Ex. https://vimeo.com/870365206" },
    { type: "boolean", name: "fond_colore", label: "Fond sable" },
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
          router: ({ document }) => (document._sys.filename === "accueil" ? `${basePath}/` : `${basePath}/${document._sys.filename}/`),
        },
        fields: [
          { type: "string", name: "title", label: "Titre (onglet du navigateur)", isTitle: true, required: true },
          { type: "string", name: "description", label: "Description pour Google", ui: { component: "textarea" } },
          { type: "object", name: "sections", label: "Sections (faites glisser pour changer l'ordre)", list: true, templates: [centre, texte, galerie, video] },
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
          ] },
          { type: "string", name: "adresse", label: "Adresse" },
          { type: "string", name: "telephone", label: "Téléphone" },
          { type: "string", name: "email", label: "E-mail" },
          { type: "string", name: "instagram", label: "Lien Instagram" },
          { type: "string", name: "facebook", label: "Lien Facebook" },
          { type: "boolean", name: "mention_demo", label: "Afficher le bandeau « aperçu »" },
        ],
      },
    ],
  },
});
