import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import sitemapPlugin from 'vite-plugin-sitemap'
import { projects } from './src/data/projects.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), sitemapPlugin({
    hostname: 'https://www.marcbasas.com',
    generateRobotsTxt: false, // Se usa public/robots.txt
    dynamicRoutes: ['/about', '/legal', ...[...projects.web, ...projects.games].map(({ slug }) => `/project/${slug}`)],
    exclude: ['/Admin1997', // El panel no se anuncia en el sitemap
        '/404',
        '/404.html',
        '/games/Constelations/build/web',
        '/games/ProbaWeb/build/web'],
  })],
  server: {
    host: true,
    port: 5173, 
  },
  base: '/',
  build: {
    target: 'es2015'
  }
})
