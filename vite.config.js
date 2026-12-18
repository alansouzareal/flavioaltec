import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    build: {
        rollupOptions: {
            input: {
                main: 'index.html',
                show: 'acoes/show-da-bruna-karla.html',
                athletes: 'acoes/patrocinio-de-atletas.html',
                donations: 'acoes/entrega-de-cestas-basicas.html',
                caltec: 'caltec.html',
            },
        },
    },
});
