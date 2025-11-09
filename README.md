# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

### YoPrint React Coding Project Spec ###
### Anime Search App ###
Name: Muhamad Fitry Bin Abdul Jalil

### Technical Stack ###

1. React 18+
2. TypeScript
3. React Hooks (no class components)
4. Redux Toolkit (state management)
5. react-router-dom (SPA navigation)
6. MUI (Material-UI) for UI components

### Tools ###

1. npm (package manager)
2. Vite (dev server, running on port 4000)
3. Axios (for API requests)

### API ###

1. Jikan API v4 (fetch anime data)

### Features ###

1. Search Anime – instant search with debouncing (250ms).
2. Pagination – server-side, with next/previous buttons and proper handling when navigating back from detail page.
3. Detail Page – shows anime title, synopsis, episodes, score, rating, type, and links to watch online (MyAnimeList, Crunchyroll, 9anime).
4. Skeleton Loading – animated placeholders while data is being fetched.
5. Error Handling – handles API errors gracefully, including 429 rate limit errors.

### Bonus Implementation ###

1. Responsive Design – works on desktop and mobile.
2. Dark Mode – toggleable on mobile and PC.
3. Rating Color Codes – colors code across Search and Detail pages.
4. Skeleton Placeholders – instead of spinners, shows card-like skeletons.
5. Clean Layout – cards, pagination, and filters arranged neatly.

### Miscellaneous ###

1. Debounced Instant Search – prevents excessive API calls.
2. Persistent Filters – selecting filters shows results even with empty search query.
3. Safe Navigation – navigating to DetailPage and back preserves state.
4. External Links – opens anime in other streaming/watching sites

### Website ###

https://anime-search-app-fitryjalil.netlify.app/