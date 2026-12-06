import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => {
  // Public site origin used by index.html for og:url, canonical and social images.
  // Override at build time with the final domain (no trailing slash).
  process.env.VITE_SITE_URL ||= 'https://alaa157.github.io/caregiver-daily-notes';
  return {
    plugins: [react()],
  };
});
