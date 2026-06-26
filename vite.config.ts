import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/pango-vehicle-marketplace/',
  plugins: [react()]
});
