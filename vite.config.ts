import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Names the lazily loaded editor language chunks after their language instead of `dist-*`.
// Only the file name changes; chunking itself stays automatic.
function chunkFileName(chunk: { moduleIds: string[] }): string {
  const ids = chunk.moduleIds.map(id => id.replace(/\\/g, '/'));
  const mode = ids.map(id => id.match(/node_modules\/@codemirror\/(?:lang-(\w+)\/|legacy-modes\/mode\/(\w+)\.js$)/)).find(Boolean);
  const name = mode ? `lang-${mode[1] ?? mode[2]}` : ids.every(id => id.includes('node_modules/@lezer/lr/')) ? 'lezer-lr' : '[name]';
  return `assets/${name}-[hash].js`;
}

export default defineConfig({
  base: './',
  plugins: [react()],
  build: { rolldownOptions: { output: { chunkFileNames: chunkFileName } } },
});
