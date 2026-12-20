# Code de la route FR–RU

Entraînement bilingue au permis B français. Le site existant est servi par GitHub Pages et conserve la connexion par pseudo et la progression Supabase. Il ne contient pas les questions officielles de l’ETG.

- 10 thèmes, 5 séries de 20 questions par thème.
- 3 examens blancs distincts de 40 questions, seuil de 35/40, corrigés à la fin.
- Chaque question a une photo réelle de contexte ou une séquence filmée à observer. Les dessins et les images générées ne servent pas de support aux questions.
- Si une photo est illustrative, les détails de l’exercice restent dans l’énoncé.
- Les variantes d’entraînement changent les données ou circonstances ; le planificateur écarte les doublons de libellé en français ou en russe.
- [Crédits des scènes filmées](CREDITS-MEDIAS.md).

## Vérifier

Avec Node.js 24 et FFmpeg : `node tests/completion.mjs`. Pour contrôler les illustrations : `node tests/photos.mjs`.

Test de navigation (connexion et sauvegarde simulées) : avec Playwright installé, `node tests/mobile.mjs`. Définir `CHROMIUM` pour employer un autre binaire. Les tests ne se connectent à aucun compte réel et n’écrivent rien dans Supabase.
