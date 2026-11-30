import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'cs-design-system/tokens.css';
import 'cs-design-system/foundations.css';
import './index.css';
import App from './App.jsx';
import { interceptLinks } from './router.js';

// Enlaces internos (<a href> de los componentes) sin recargar la página.
interceptLinks();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
