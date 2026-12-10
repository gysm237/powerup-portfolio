# PowerUP V5 — Portfolio + Blog technique

Portfolio personnel bilingue de Steve Martial, construit avec Next.js, React et MDX.

## Installation

1. Installer Node.js LTS et Git.
2. Ouvrir un terminal dans ce dossier.
3. `npm install`
4. `npm run dev`
5. Ouvrir http://localhost:3000
6. Avant publication, exécuter `npm run build`.

**Ce projet n'est pas un simple fichier HTML.** Il faut installer ses dépendances.

## Publication d'un write-up

1. Dupliquer `content/writeups/TEMPLATE.fr.mdx` et créer `mon-challenge.fr.mdx`.
2. Créer `mon-challenge.en.mdx` avec le même nom de base.
3. Renseigner les métadonnées (titre, plateforme, difficulté, date, catégorie, tags).
4. Placer les captures dans `public/images/` puis utiliser `![Description](/images/fichier.png)`.
5. Vérifier les captures, secrets, flags et règles de la plateforme.
6. Mettre `status: "published"` dans **les deux** fichiers après validation.
7. Envoyer les changements sur GitHub. Un déploiement Vercel connecté à GitHub pourra reconstruire le site.

Les fichiers `draft` sont exclus du catalogue public.

## Fonctionnalités

- Pages distinctes : accueil, catalogue, articles MDX, connaissances, présentation et contact.
- FR/EN, avec deux fichiers par article.
- Recherche par titre, tags et plateforme, filtre par catégorie.
- Terminal simulé, historique, autocomplétion et boutons rapides.
- Fond animé discret, pause et prise en charge de `prefers-reduced-motion`.
- Statistiques dérivées des publications, sans chiffres fictifs.
- Métadonnées, robots.txt, sitemap conditionnel, en-têtes de sécurité de base.
- Images originales des deux brouillons.

## Points à terminer avant mise en ligne

- Vérifier les conditions de publication des flags/captures sur CyLab Security Academy.
- Relire les traductions anglaises et compléter les informations exactes des challenges.
- Ajouter les vrais liens GitHub/LinkedIn et les certifications vérifiées.
- Tester sur navigateurs et mobiles, lancer un audit d'accessibilité et de performances.
- Configurer `NEXT_PUBLIC_SITE_URL` avec le vrai domaine et adapter la politique CSP si nécessaire.
- Installer les dépendances puis vérifier la compilation ; aucun test npm/build n'a été exécuté dans cet environnement.

## Déploiement

Créer un dépôt GitHub, y envoyer ce dossier et importer le dépôt dans Vercel comme projet Next.js. Configurer la variable d'environnement `NEXT_PUBLIC_SITE_URL`.


## V5.4: audit responsive

- CSS responsive consolidé (ancien patch V5.3 supprimé).
- Ordre des éléments de navigation corrigé : logo, langue/menu, liens en dessous.
- Menu compact, cibles tactiles >= 44px, retour à la page active.
- About Me : photo réduite sur téléphone, texte et boutons rééquilibrés.
- Catalogue, articles, sommaire, captures et terminal adaptés aux petits écrans.
- Contrôles prévus à 320, 375, 400, 768, 1024 et 1440px.

Ne pas réappliquer les anciens patchs CSS V5.2/V5.3 sur ce projet complet.


## V5.5 — version regroupée

Cette archive contient les améliorations UX et responsive consolidées. Utilisez-la à la place des anciens patchs V5.1 à V5.4, pas en supplément. Voir `VALIDATION.md`.
