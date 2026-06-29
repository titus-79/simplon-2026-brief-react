## Installation et creation de projet

### Prerequis

- Node.js >= 18 (verifier avec `node -v`)
- npm >= 9 ou pnpm / yarn

### Vite

Vite est l'outil de build recommande aujourd'hui. Il est plus rapide que Create React App et activement maintenu.

```bash
# Avec npm
npm create vite@latest mon-projet -- --template react-ts

# Avec pnpm
pnpm create vite mon-projet --template react-ts

# Avec yarn
yarn create vite mon-projet --template react-ts
```

Templates disponibles : `react`, `react-ts`, `react-swc`, `react-swc-ts`

```bash
# Entrer dans le projet et installer les dependances
cd mon-projet
npm install

# Lancer le serveur de developpement
npm run dev
```

Structure generee par Vite :

```
mon-projet/
  public/
  src/
    assets/
    App.tsx
    main.tsx
  index.html
  package.json
  tsconfig.json
  vite.config.ts
```

### Create React App (CRA) - deprecie

CRA n'est plus maintenu activement. A eviter pour les nouveaux projets.

```bash
npx create-react-app mon-projet --template typescript
```

### Scripts npm usuels

| Commande | Role |
|---|---|
| `npm run dev` | Lance le serveur de developpement (Vite) |
| `npm run build` | Compile pour la production dans `dist/` |
| `npm run preview` | Previsualise le build de production |
| `npm run lint` | Lance ESLint |

### Dependances courantes a installer

```bash
# Routing
npm install react-router-dom

# Requetes HTTP
npm install axios
# ou utiliser fetch natif

# Gestion d'etat global
npm install zustand
# ou
npm install @reduxjs/toolkit react-redux

# Formulaires
npm install react-hook-form
npm install zod  # validation de schema

# UI
npm install tailwindcss
```

---

## Composant fonctionnel

Un composant est une fonction qui retourne du JSX. En TypeScript, les props sont typées via une interface.

```tsx
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

const Button = ({ label, onClick, disabled = false }: ButtonProps) => (
  <button onClick={onClick} disabled={disabled}>
    {label}
  </button>
);

export default Button;
```

> Un composant doit commencer par une majuscule. Si le nom commence par une minuscule, React le traite comme une balise HTML native.
