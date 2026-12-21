# Nouveau parcours à photos indispensables (brouillon, non publié)

Chaque question de ce lot part d’une photo réelle et d’un indice qu’il faut aller chercher dans le cadre. Le bon choix ne doit pas être donné par l’énoncé. Les conditions supplémentaires (par exemple « s’il commande ma voie ») sont mentionnées uniquement pour poser correctement la règle.

- Un même fichier, une même source originale ou un dérivé de cette source ne peut être repris pour une autre question. Les dix vidéos réelles déjà préparées restent un mode distinct.
- Dans une future page de quiz, placer le visuel avant les choix, permettre le zoom, et signaler un échec de chargement (réessayer/revenir) au lieu de demander de deviner. Les légendes de réponse et l’indice ne sont affichés qu’au corrigé.
- Ne pas réaffecter les identifiants historiques ni modifier la progression du site public tant que le nouveau catalogue n’a pas les 50 séries et les trois examens complets.
- Conserver la provenance et la licence de la photo telle qu’indiquée dans les crédits de l’original ; ne pas substituer une illustration générée ou une image générique.
- Vérification structurelle : `node editorial/audit.mjs`. La pertinence de l’indice se relit sur les pixels et ne s’établira jamais par le test du fichier seul.

Pour recréer l’aperçu à partir de tous les lots validés : `node editorial/catalogue.mjs --preview`. Le drapeau `--release` refuse la publication tant que les 1 159 places photo ne sont pas remplies. Les 10 questions vidéo authentiques restent séparées.

Après `--preview`, `python editorial/verifier-ressemblances.py` (Pillow) signale aussi les paires visuellement très proches, même si les fichiers et les liens diffèrent. Comparer les images signalées avant de les retenir. Ce test n’est pas une preuve d’exclusivité : les recadrages prononcés et les images successives d’une même scène exigent une vérification manuelle.

Les photographies de premiers secours proviennent aussi, lorsque le crédit et le statut individuel de domaine public sont établis, de [DVIDS](https://www.dvidshub.net/about/copyright). L’auteur, le lien original et l’avertissement officiel de non-approbation restent affichés lorsque la photo est montrée. Ce sont des exemples de lecture d’images, pas des procédures américaines transposées en France. Lors de l’intégration au site, reprendre cet affichage dans les questions, corrections, et vues agrandies.

La répartition testée dans `repartition-photos.mjs` produit cinq séries de vingt et douze places d’examen par thème (quatre par examen). Elle vérifie que les photos des entraînements, examens et série mixte ne se recoupent pas. `node editorial/test-repartition.mjs` contrôle les volumes et l’exclusivité sur un catalogue fictif ; `--release` répète le contrôle sur le véritable catalogue une fois complet. Ce module de répartition n’est pas encore raccordé à l’interface publique.

`adaptateur-photos.mjs` convertit les énoncés vers le format du site et donne à chaque nouvelle question un identifiant stable dérivé de la clé de sa photo. L’historique, les vidéos et les anciens identifiants numériques ne changent pas. `node editorial/test-adaptateur.mjs` le vérifie sur un catalogue synthétique. Le futur export `node editorial/exporter-photos.mjs chemin-de-brouillon.js` refuse les catalogues incomplets et n’écrase jamais un fichier. Il ne modifie ni l’interface ni le site.

Le transformateur `preparer-interface.mjs` accepte seulement la version de référence de l’index public conservée dans `/tmp/permis-env-0430/main.html` et crée un nouvel index dans un sous-dossier de `/tmp`. Il ne change pas `index.html`. Sur cet index de brouillon, `node editorial/test-parcours-photos.mjs chemin/vers/index.html` utilise une banque synthétique et un compte local simulé : cinq séries accessibles dans chacun des dix thèmes, trois examens de 40, dix vidéos inchangées, blocage tant que l’image est absente, correction et conservation des identifiants historiques. Le test ne se connecte pas à Supabase et ne valide pas Safari natif ni les images du catalogue final.

Au moment de la publication, passer également l’export réel en troisième argument : `node editorial/test-parcours-photos.mjs chemin/vers/index.html chemin/vers/photos-validees.js`. Le test contrôle alors les fichiers locaux et les réponses du vrai catalogue dans le parcours simulé. Le trafic réseau non local est bloqué dans ce test.
