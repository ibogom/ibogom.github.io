import '@fontsource-variable/inter/opsz.css';
import './styles/index.css';

import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

import { App } from './app';

const container = document.getElementById('root');
if (!container) throw new Error('#root not found');

const tree = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Production HTML is prerendered (see scripts/prerender.mjs); dev serves an empty root.
if (container.hasChildNodes()) hydrateRoot(container, tree);
else createRoot(container).render(tree);
