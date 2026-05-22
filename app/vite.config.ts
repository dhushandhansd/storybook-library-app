// app/vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // 1. Map the library name to the actual module file
      // Check if your file is .mjs or .js and update accordingly
      'shree-ui-library': path.resolve(__dirname, '../library/dist/index.mjs'), 
      
      // 2. Map the CSS path
      'shree-ui-library/dist/style.css': path.resolve(__dirname, '../library/dist/index.css'),
      
      // 3. Prevent the "Invalid Hook Call" error by forcing a single React instance
      'react': path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
    },
  },
});