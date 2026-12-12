// Ajoute l'adresse du site devant les images (ex. /tinkou/uploads/logo.jpg)
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const img = (p?: string | null) => (!p ? "" : /^https?:/.test(p) ? p : base + p);

// Liens internes (ex. /halte-jeux/) : ajoute l'adresse du site devant
export const lienSite = (p?: string | null) => (!p ? "#" : p.startsWith("/") ? base + p : p);
