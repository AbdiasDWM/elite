# TODO

## Objectif

Corriger l’absence d’affichage des images sur la page produit (`/product/[id]`).

## Étapes

- [ ] Inspecter le rendu actuel de la page produit et identifier où afficher l’image.
- [ ] Mettre à jour `src/app/product/[id]/page.tsx` pour remplacer le viewer 3D par `next/image` utilisant `item.image`.
- [ ] S’assurer que le layout fonctionne (dimensions/`fill` + `relative`).
- [ ] Vérifier que les chemins images (`/food/*.jpg`) pointent bien vers `public/food/*.jpg`.
- [ ] Optionnel: fallback quand `item.image` est absent.
