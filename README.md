# VoyagesPlus

Une démo d’agence de voyage construite avec React et Vite. Le projet met l’accent sur une découverte de séjours simple, une interface responsive et un parcours de demande transparent.

> [Voir la démo](https://millekibrad.github.io/agencedevoyage/)

## Fonctionnalités

- Recherche textuelle et filtres par style de voyage.
- Séjours présentés avec des informations lisibles et des appels à l’action cohérents.
- Favoris enregistrés uniquement dans le navigateur avec `localStorage`.
- Navigation mobile accessible et lien d’évitement vers le contenu principal.
- Formulaire de préparation de séjour avec libellés, contrôles natifs et date de départ minimale.
- Respect du réglage système de réduction des animations.

Le formulaire est volontairement une démo : il ne transmet aucune donnée, ne crée aucune réservation et ne traite aucun paiement.

## Démarrer le projet

Prérequis : Node.js 20 ou une version plus récente.

```bash
npm ci
npm run dev
```

Puis ouvrir l’adresse indiquée par Vite. Les autres commandes utiles sont :

```bash
npm run lint
npm run build
npm run preview
```

## Structure

```text
src/
├── App.tsx       # Interface, données de démonstration et interactions côté client
├── index.css     # Design system et styles responsive
└── main.tsx      # Point d’entrée React
```

## Qualité, accessibilité et performance

- La page utilise des éléments HTML sémantiques, des libellés de formulaire, des retours d’état accessibles et des styles de focus visibles.
- Les visuels des cartes sont chargés à la demande avec `loading="lazy"` et `decoding="async"`.
- Le chemin Vite est configuré pour GitHub Pages (`/agencedevoyage/`).
- GitHub Actions exécute le lint et le build à chaque pull request et à chaque mise à jour de `main`.
- Dependabot vérifie chaque semaine les mises à jour npm.

## Feuille de route

Avant une mise en production, il faudra notamment :

1. Connecter le formulaire à un service sécurisé avec validation serveur et protection anti-spam.
2. Ajouter un moteur de disponibilité et de prix réel ; ne jamais traiter de paiement uniquement côté client.
3. Héberger et optimiser les images sous son propre contrôle, avec texte alternatif éditorialisé.
4. Ajouter des tests de composants et des tests de parcours utilisateur.
5. Réévaluer régulièrement les dépendances et mettre en place un suivi des vulnérabilités.

## Déploiement

Le workflow `Deploy GitHub Pages` publie automatiquement le dossier `dist/` lorsque les changements sont fusionnés sur `main`. Dans les réglages GitHub Pages du dépôt, sélectionner **GitHub Actions** comme source de déploiement si ce n’est pas déjà le cas.
