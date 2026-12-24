import '@fontsource-variable/mona-sans/wdth.css';
import '@fontsource-variable/geist-mono';
// Used by the Jornal and Gibi looks. Each file downloads only when its look is on.
import '@fontsource-variable/source-serif-4/opsz.css';
import '@fontsource-variable/baloo-2';
import '@fontsource-variable/nunito';
import './styles.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './site/app';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
