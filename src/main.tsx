import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import SiteApp from './site/SiteApp';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* reducedMotion="user" makes every framer-motion animation respect the
        OS-level prefers-reduced-motion setting automatically. */}
    <MotionConfig reducedMotion="user">
      <SiteApp />
    </MotionConfig>
  </StrictMode>,
);
