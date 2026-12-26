import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './integre/etat'; // tout en premier : le stockage peut être bloqué dans un cadre
import './migrate'; // en premier : recopie les données de l'ancienne adresse avant que le reste les lise
import { App } from './App';
import { surveillerVersion } from './maj';
import '@fontsource/limelight/latin-400.css';
import '@fontsource/outfit/latin-400.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/outfit/latin-800.css';
import './styles.css';
import './cabaret.css';

surveillerVersion();
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
