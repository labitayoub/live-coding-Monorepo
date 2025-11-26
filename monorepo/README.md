# Monorepo avec pnpm, Turborepo et Vite

Projet de démonstration d'un monorepo moderne avec:
- **pnpm workspace** pour la gestion des packages
- **Turborepo** pour l'orchestration des builds
- **Bibliothèque UI** partagée (`@monorepo/ui`)
- **Application Vite React** (`@monorepo/web`)

## Structure du projet

```
monorepo/
├── apps/
│   └── web/                 # Application Vite React
│       ├── src/
│       ├── package.json
│       └── vite.config.ts
├── packages/
│   └── ui/                  # Bibliothèque UI partagée
│       ├── src/
│       │   ├── Button.tsx
│       │   ├── Card.tsx
│       │   └── index.ts
│       └── package.json
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## Installation

```bash
pnpm install
```

## Commandes disponibles

### Développement
```bash
pnpm dev
```
Lance tous les projets en mode développement.

### Build
```bash
pnpm build
```
Build tous les projets.

### Lint
```bash
pnpm lint
```
Vérifie le code avec ESLint.

## Packages

### @monorepo/ui
Bibliothèque de composants React partagés:
- `Button` - Composant bouton avec variantes (primary, secondary, danger)
- `Card` - Composant carte avec titre et footer optionnels

### @monorepo/web
Application Vite React qui utilise la bibliothèque `@monorepo/ui`.

## Technologies

- **pnpm** - Gestionnaire de packages rapide et efficace
- **Turborepo** - Système de build haute performance pour monorepos
- **Vite** - Build tool ultra-rapide
- **React 18** - Bibliothèque UI
- **TypeScript** - Typage statique
