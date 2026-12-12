// Ajoute l'adresse du site devant les images (ex. /tinkou/uploads/logo.jpg)
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const img = (p?: string | null) => (!p ? "" : /^https?:/.test(p) ? p : base + p);
