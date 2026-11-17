import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'cs-design-system/tokens.css';
import 'cs-design-system/foundations.css';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
