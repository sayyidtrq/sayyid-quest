import { defineConfig } from 'vite';

// base './' so the build works from an itch.io subfolder
// Phaser alone is ~1.5 MB minified, so the default 500 kB warning is noise
export default defineConfig({ base: './', build: { chunkSizeWarningLimit: 2000 } });
