# Modèle « site commerçant » modifiable par blocs

Site Jekyll hébergé gratuitement sur GitHub Pages, modifiable sans code via Pages CMS (https://app.pagescms.org).

## Ce que le client peut faire seul

- Créer, renommer et supprimer des **pages**.
- Dans chaque page, **ajouter, supprimer et réordonner des sections** : bannière, texte et photo, prestations et prix, galerie, avis, équipe, horaires, FAQ, bandeau d'appel, contact.
- Modifier le **menu** et le bouton de réservation.
- Choisir les **couleurs** (6 palettes ou une couleur sur mesure), les **polices** (6 au choix) et le **logo**.
- Modifier tous les textes, photos, prix, horaires et coordonnées.

Le design (`_layouts`, `_includes`, `assets/style.css`) reste sous ton contrôle : le client ne peut pas le casser.

## Mise en ligne d'un nouveau client

1. Crée un dépôt **public** à partir de ce modèle (bouton « Use this template » si le dépôt est marqué comme modèle).
2. Dans `_config.yml`, mets `baseurl: "/nom-du-depot"` (ou `""` avec un nom de domaine).
3. Settings → Pages → Source : **Deploy from a branch**, branche `main`, dossier `/ (root)`. GitHub construit le site tout seul, sans configuration.
4. Sur app.pagescms.org, ouvre le dépôt et invite l'e-mail du client.
5. Dans Réglages, décoche « Afficher site de démonstration ».

## Fichiers

| Dossier | Rôle |
|---|---|
| `pages/` | une page par fichier, avec ses sections |
| `_data/reglages.yml` | nom, logo, couleurs, polices, menu, coordonnées |
| `_data/palettes.yml`, `_data/polices.yml` | choix proposés dans la page admin |
| `_includes/blocks/` | le gabarit de chaque type de section |
| `assets/` | style, polices (licence OFL, hébergées sur le site) et images |

Les images de démonstration sont des illustrations SVG créées pour ce modèle (libres de droits).
