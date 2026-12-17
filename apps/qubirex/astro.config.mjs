import { defineConfig } from 'astro/config';
export default defineConfig({ output: 'static', site: 'https://qubriex.com', build: { inlineStylesheets: 'always' } });
