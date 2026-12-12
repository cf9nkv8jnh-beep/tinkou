# Site Tinkou (TinaCMS)

Page d'accueil de tinkou.ch, modifiable directement sur la page grâce à TinaCMS :
on clique sur un texte ou une photo et le champ s'ouvre à gauche, on fait glisser les sections pour changer l'ordre.

- Contenu de l'accueil : `content/pages/accueil.md`
- Logo, menu, coordonnées : `content/reglages/reglages.json`
- Photos : `public/uploads/`
- Mise en page : `components/`, styles : `styles/site.css`

## Éditeur en ligne

Adresse : https://cf9nkv8jnh-beep.github.io/tinkou/admin/index.html#/~/tinkou/

Nécessite un projet Tina Cloud (gratuit jusqu'à 2 utilisateurs) relié à ce dépôt, puis dans GitHub → Settings → Secrets and variables → Actions :
- variable `TINA_CLIENT_ID` (Client ID du projet Tina Cloud)
- secret `TINA_TOKEN` (jeton « Content » en lecture seule)

## En local

```
npm install
npm run dev
```
Puis http://localhost:3000/tinkou/admin/index.html#/~/tinkou/
