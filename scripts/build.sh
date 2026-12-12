#!/usr/bin/env bash
# Construit le site. Avec les identifiants Tina Cloud : éditeur en ligne actif.
# Sans identifiants : le site est construit quand même (éditeur seulement en local).
set -e
if [ -n "$NEXT_PUBLIC_TINA_CLIENT_ID" ] && [ -n "$TINA_TOKEN" ]; then
  npx tinacms build && npx next build
else
  echo "Pas d'identifiants Tina Cloud : construction sans éditeur en ligne."
  NODE_ENV=production npx tinacms dev -c "next build"
fi
touch out/.nojekyll
