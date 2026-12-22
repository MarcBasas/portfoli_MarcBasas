# portfoli_MarcBasas - Documentación Técnica Completa

## Resumen Ejecutivo

**Marc Basas Portfolio** es un portfolio web desarrollador completo con sistema de administración CMS personalizado. Incluye frontend en React/Vite, backend en Node.js/Express, sistema de demos interactivos, gestión de archivos multimedia y despliegue en GitHub Pages.

### Características Principales
- **Portfolio responsivo** con proyectos web y juegos
- **Panel de administración completo** para gestión de contenido
- **Sistema de demos interactivos** con editor de código en vivo
- **Gestión de archivos multimedia** (imágenes, videos, demos)
- **Backups automáticos** con rotación inteligente
- **Limpieza automática** de archivos huérfanos
- **SEO optimizado** con sitemap dinámico y react-snap

---

## Puesta en Marcha

Requiere Node.js 20 o superior.

```bash
npm install                        # Frontend
npm --prefix admin/server install  # Servidor de administración
npm run dev                        # http://localhost:5173
```

El panel usa por defecto el servidor de producción. Para trabajar con uno local:

1. Copia `admin/server/.env.example` como `admin/server/.env` y define `ADMIN_PIN` y `JWT_SECRET`.
2. Crea `.env.local` en la raíz con `VITE_ADMIN_SERVER_URL=http://localhost:3001`.
3. Ejecuta `npm run admin-server` y, en otra terminal, `npm run dev`.

Los archivos `.env` están en `.gitignore` y **nunca** deben subirse al repositorio.

---

## Arquitectura del Sistema

### Stack Tecnológico

#### Frontend
- **React 19** - Librería principal (`react-helmet-async` declara React 18; se resuelve con `overrides` en `package.json`)
- **Vite 6.2** - Build tool y dev server
- **React Router DOM 7** - Enrutamiento SPA (`BrowserRouter`; los enlaces antiguos `/#/ruta` se redirigen)
- **React Helmet Async** - Gestión de meta tags
- **CodeMirror 6** - Editor de código para demos
- **Lucide** - Iconos

#### Backend (Administración)
- **Node.js 20+** - Runtime
- **Express 4.18** - Framework web
- **Multer 2** - Upload de archivos
- **Acorn** - Validación de demos sin ejecutarlos
- **express-rate-limit** - Límite de intentos de login
- **CORS 2.8** - Cross-origin requests

#### DevOps & Deployment
- **GitHub Pages** - Hosting del frontend
- **React-snap** - Pre-renderizado estático
- **Vite-plugin-sitemap** - Generación automática de sitemap
- **ESLint** - Linting de código
- **GitHub Actions** - Lint, build y tests en cada push

### Estructura de Directorios

```
marco-portfoli/
├── admin/                       # Sistema de administración
│   ├── server/                  # Backend Express
│   │   ├── server.js            # Rutas, autenticación y uploads
│   │   ├── content.js           # Validación y generación de projects.js
│   │   ├── backup-manager.js    # Backups y restauración
│   │   ├── github-sync.js       # Guarda los cambios en GitHub
│   │   ├── config.js            # Rutas y variables de entorno
│   │   ├── test/                # Tests de la API
│   │   ├── .env.example         # Plantilla de configuración
│   │   └── package.json         # Deps del servidor
│   ├── scripts/                 # Scripts utilitarios
│   │   └── check-server.js      # Health check
│   ├── docs/                    # Documentación
│   │   └── README.md            # Guía técnica
│   └── examples/                # Archivos de ejemplo
│       └── ejemplo-demo.js      # Template demo
├── public/                      # Assets estáticos
│   ├── img/                     # Imágenes del portfolio
│   ├── vids/                    # Videos y posters
│   ├── games/                   # Juegos embebidos
│   └── robots.txt, manifest...  # PWA y SEO
├── src/                         # Código fuente React
│   ├── components/              # Componentes reutilizables
│   │   ├── ui/                  # UI base (Header, Footer, Layout)
│   │   ├── projectComponents/   # Componentes específicos
│   │   ├── LiveEditor*.jsx      # Sistema de demos
│   │   └── *.jsx/.css          # Componentes individuales
│   ├── data/                    # Datos del portfolio
│   │   ├── demos/               # Demos interactivos (.js)
│   │   ├── projects.js          # Datos principales (también generan el sitemap)
│   │   ├── projectsLoader.js    # Carga desde el servidor, con fallback estático
│   │   └── parseProjects.js     # Interpreta los datos del servidor sin ejecutarlos
│   ├── pages/                   # Páginas principales
│   │   ├── AdminPage.jsx/css    # Panel de administración
│   │   ├── Landing.jsx          # Página principal
│   │   ├── ProjectPage.jsx      # Detalle de proyecto
│   │   └── About.jsx            # Página sobre mí
│   ├── styles/                  # Estilos globales
│   │   ├── variables.css        # Variables CSS
│   │   ├── base.css             # Estilos base
│   │   └── index.css            # Entrada principal
│   ├── utils/                   # Utilidades
│   │   ├── adminApi.js          # Cliente API admin
│   │   ├── ContactContext.jsx   # Context para contacto
│   │   └── *.jsx                # Utilidades diversas
│   └── main.jsx                 # Punto de entrada React
├── package.json                 # Dependencias y scripts
├── vite.config.js               # Configuración Vite
└── README.md                    # Este archivo
```

---

## Sistema de Diseño

### Paleta de Colores
```css
--color-background: #dbd9c3;  /* Beige principal */
--color-menu: #e5ff70;        /* Verde fluor (accent) */
--color-text: #1b1b1b;        /* Negro para texto */
```

### Tipografía
- **Inter**: Títulos, menús, texto destacado
- **Arimo**: Texto general, descripciones

### Grid System
- **Unidades base**: `calc(100vw / 192)` y `calc(100vh / 108)`
- **Breakpoints**: 480px (sm), 768px (md), 1024px (lg)

### Componentes de Diseño
- **Layout responsivo** con header fijo y footer
- **Sistema de grid** flexible para proyectos
- **Navegación dropdown** para proyectos
- **Modales** para detalles de proyecto
- **Estados de carga** y feedback visual

---

## Sistema de Componentes

### Layout y Navegación

#### Layout.jsx
```jsx
// Estructura base de toda la aplicación
<ContactProvider>
  <Helmet> // Meta tags globales
  <div className="layout">
    <Header />
    <main><Outlet /></main> // React Router outlet
    <Footer />
  </div>
</ContactProvider>
```

#### Header.jsx
- **Navegación principal**: About, Logo (desktop), Proyectos
- **Dropdown de proyectos**: Lista completa con filtrado
- **Versión móvil**: Overlay full-screen
- **Estado activo**: Highlighting de página actual

#### Características avanzadas:
- **Click outside** para cerrar dropdown
- **Keyboard navigation** (Escape para cerrar)
- **Schema.org markup** para SEO
- **Lazy loading** de imágenes en dropdown

### Sistema de Páginas

#### Landing.jsx
- **Hero section** con introducción
- **Grid de proyectos** responsivo
- **Filtros por categoría** (web/games)
- **Contact section** integrado

#### ProjectPage.jsx
- **Detalle completo** del proyecto
- **Galería de imágenes/videos**
- **Player de video** personalizado
- **Demos interactivos** (si aplica)
- **Navegación entre proyectos**
- **Meta tags dinámicos** por proyecto

#### AdminPage.jsx
- **CRUD completo** de proyectos
- **Upload de archivos** con progress
- **Preview en tiempo real**
- **Gestión de demos** interactivos
- **Interface independiente** del layout principal

### Sistema de Demos Interactivos

#### LiveEditor Components
```jsx
// Estructura del sistema de demos
LiveEditor.jsx (wrapper)
├── LiveEditorDesktop.jsx  // Versión escritorio
└── LiveEditorMobile.jsx   // Versión móvil
```

#### Características del Editor:
- **CodeMirror 6** para edición de código
- **Split view** ajustable (código/preview)
- **Tabs dinámicos** (HTML, CSS, JS)
- **Preview en iframe** en tiempo real
- **Responsive preview** (desktop/mobile)
- **Export/Open in new tab**

#### Estructura de Demos:
```javascript
export const miDemo = {
  html: `<!-- Código HTML -->`,
  css: `/* Código CSS */`,
  js: `// Código JavaScript`
};
```

---

## Gestión de Datos

### projects.js - Estructura de Datos

```javascript
export const projects = {
  web: [
    {
      id: 1,                           // Único por categoría
      category: "final|demo",          // Tipo de proyecto
      title: "TÍTULO COMPLETO",       // Nombre display
      titleMin: "Título corto",       // Para navegación
      slug: "url-friendly-slug",      // Para routing
      finished: true|false,           // Estado de desarrollo
      description: "Descripción...",  // Texto descriptivo
      previewImage: BASE + "path",    // Imagen principal
      video: BASE + "path",           // Video (opcional)
      poster: BASE + "path",          // Poster video (opcional)
      url: "https://...",             // URL externa (opcional)
      git: "https://github.com/...",  // Repositorio (opcional)
      files: demoObject,              // Objeto demo (opcional)
      keywords: "palabra1, palabra2"  // SEO keywords
    }
  ],
  games: [ /* misma estructura */ ]
};
```

#### Características de la gestión:
- **BASE path dinámico** para deployment
- **Imports automáticos** de demos
- **Validación de estructura** en backend
- **Hot reload** en desarrollo

### Sistema de Demos

#### Convenciones de nombres:
- **Archivo**: `proyecto-slug-demo.js`
- **Export**: `proyectoSlugDemo` (camelCase)
- **Detección automática** por slug

#### Pipeline de demos:
1. **Upload** vía admin panel
2. **Validación** de sintaxis JavaScript
3. **Verificación** de estructura {html, css, js}
4. **Generación automática** de imports
5. **Asignación** a proyecto por slug matching

---

## Panel de Administración

### Backend Express Server

#### API Endpoints:
```javascript
GET    /api/health                      // Health check
GET    /api/projects                    // projects.js actual (público)
POST   /api/auth/login                  // Login con PIN (máx. 10 fallos cada 15 min)
POST   /api/auth/validate               // Validar token
// Con token de sesión:
POST   /api/admin/save-projects         // Guardar proyectos + backup y limpieza
POST   /api/admin/upload-image          // Upload imágenes (10MB max)
POST   /api/admin/upload-video          // Upload videos (100MB max)
POST   /api/admin/upload-demo           // Upload demos JS (5MB max)
GET    /api/admin/backups               // Listar backups
POST   /api/admin/backups/create        // Backup manual
POST   /api/admin/backups/cleanup       // Eliminar backups antiguos
POST   /api/admin/backups/:id/restore   // Restaurar un backup
DELETE /api/admin/backups/:id           // Eliminar un backup
```

#### Validaciones de upload:
- **Imágenes**: jpeg, jpg, png, gif, webp, avif
- **Videos**: mp4, webm, mov, avi, mkv
- **Demos**: .js con estructura válida

#### Procesamiento de archivos:
```javascript
// Naming convention para uploads
const fileName = `${originalName}-${timestamp}.${ext}`;

// Storage locations
Images/Videos → public/img/ | public/vids/
Demos → src/data/demos/
```

### Frontend Admin Interface

#### Características del panel:
- **Modal-based UI** para edición
- **Drag & drop** para archivos
- **Preview en tiempo real** de uploads
- **Validación client-side** antes de submit
- **Progress indicators** para uploads
- **Error handling** con mensajes específicos

#### Estado del formulario:
```javascript
const [formData, setFormData] = useState({
  title: '', titleMin: '', slug: '',
  category: 'web', finished: true,
  description: '', previewImage: '',
  video: '', poster: '', url: '', git: '',
  keywords: '', hasDemo: false
});
```

#### Funcionalidades avanzadas:
- **Auto-generación de slugs** desde título
- **Upload con progress** y preview
- **Detección de demos** existentes
- **Validación en tiempo real**

---

## Sistema de Backups y Limpieza


### Limpieza de Archivos Huérfanos

#### Trigger automático:
- **Al eliminar proyecto** vía admin panel
- **Detección de archivos** asociados
- **Eliminación segura** con logs

#### Archivos que se limpian:
```javascript
const cleanupProjectFiles = async (projectData) => {
  // Imagen preview
  if (projectData.previewImage) { /* eliminar */ }
  // Video
  if (projectData.video) { /* eliminar */ }
  // Poster
  if (projectData.poster) { /* eliminar */ }
  // Demo asociado por slug
  if (projectData.category === 'demo') { /* eliminar demo.js */ }
};
```

#### Manejo de paths:
```javascript
// Extrae path real de "BASE + path"
const extractRealPath = (pathString) => {
  if (pathString.includes('BASE + "')) {
    return pathString.split('BASE + "')[1].replace(/"/g, '');
  }
  return pathString;
};
```

---

## Build y Deployment

### Scripts NPM

```json
{
  "scripts": {
    "dev": "vite",                    // Dev server
    "admin-server": "...",            // Backend
    "admin-dev": "...",               // Backend con reload
    "check-server": "...",            // Health check
    "lint": "eslint .",               // Linting
    "test": "...",                    // Tests del backend
    "build": "...",                   // Build + 404.html (SPA fallback)
    "postbuild": "react-snap",        // Pre-renderizado
    "deploy": "gh-pages -d dist"      // Deploy a GitHub Pages
  }
}
```

### Rutas, Sitemap y Pre-renderizado

- `vite.config.js` genera `sitemap.xml` a partir de `projects.js`: no hay que mantener la lista a mano.
- `react-snap` parte de `/` y sigue los enlaces, así que los proyectos nuevos se pre-renderizan solos en `dist/project/<slug>/index.html`.
- Cada página define sus metadatos con Helmet. No los repitas en `index.html`: aparecerían en todas.
- Las rutas no pre-renderizadas (como `/project/<nuevo>`) las sirve `404.html`, que arranca la misma aplicación.

### GitHub Pages Setup

#### Características del deployment:
- **Custom domain** apuntando a GitHub Pages
- **404.html** arranca la app en cualquier ruta sin archivo propio
- **Static assets** optimizados automáticamente
- **Pre-rendered pages** para mejor SEO
- **Despliegue manual** con `npm run deploy` (publica `dist` en la rama `gh-pages`)

---

## Componentes Específicos

### VideoPlayer Component

```jsx
// Reproductor de video personalizado
<VideoPlayer 
  videoSrc={project.video}
  posterSrc={project.poster}
  title={project.title}
/>
```

#### Características:
- **Controls personalizados** con overlay
- **Lazy loading** hasta interacción
- **Responsive** con aspect ratio fijo
- **Fallback** a poster si no hay video

### GameFrame Component

```jsx
// Iframe para juegos embebidos
<GameFrame 
  src={project.url}
  title={project.title}
  fullscreen={true}
/>
```

#### Características:
- **Sandbox security** para iframes
- **Fullscreen API** integration
- **Loading states** con skeleton
- **Error boundaries** para fallos

### ProjectCard Component

```jsx
// Card para grid de proyectos
<ProjectCard 
  project={project}
  category={category}
  isHighlighted={featured}
/>
```

#### Características:
- **Image optimization** con lazy loading
- **Status indicators** (finished/in-progress)
- **Category badges** con colores

---

## SEO y Performance

### Meta Tags Dinámicos

```jsx
// Por página usando React Helmet
<Helmet>
  <title>{project.title} - Marc Basas Portfolio</title>
  <meta name="description" content={project.description} />
  <meta property="og:title" content={project.title} />
  <meta property="og:image" content={project.previewImage} />
  <meta name="keywords" content={project.keywords} />
</Helmet>
```

### Optimizaciones de Performance

#### Code Splitting:
- **React.lazy()** para el editor de demos (CodeMirror solo se descarga en escritorio)

#### Image Optimization:
- **WebP format** para las imágenes del portfolio
- **Portadas verticales** para móvil en `public/img/portrait`, generadas por `scripts/portrait-images.js` antes de cada build
- **Fuentes propias** en `public/fonts`, sin peticiones a Google

#### JavaScript Optimization:
- **Tree shaking** y minificación con Vite

### Sitemap Dinámico

Ver [Rutas, Sitemap y Pre-renderizado](#rutas-sitemap-y-pre-renderizado).

---

## Seguridad

### Frontend
- **Proyectos remotos como datos**: `src/data/parseProjects.js` interpreta la respuesta del servidor sin ejecutarla
- **Sandbox** en el iframe de los juegos
- **Panel** en `/Admin1997`: la ruta no es un secreto; la protección es el login

### Backend
- **Login con PIN** comparado en tiempo constante y con límite de intentos por IP
- **Sesiones JWT** (HS256) con caducidad; todas las rutas `/api/admin` exigen token
- **CORS** restringido a `ALLOWED_ORIGINS` en login y panel
- **Uploads** limitados por extensión, tipo MIME y tamaño
- **Demos** analizados con Acorn: nunca se ejecutan en el servidor
- **Datos de proyectos** validados y escapados antes de generar `projects.js`
- **Rutas** de archivos y backups validadas contra path traversal
- **Errores** internos solo en los logs, no en la respuesta

### Privacidad
- **Google Analytics** solo se carga si el visitante acepta el aviso de cookies (`src/utils/analytics.js`); puede cambiar de opinión en *Contact > Cookie settings*
- **Textos legales** en `/legal/` (`src/pages/Legal.jsx`): los datos del titular están al principio del archivo. Actualízalos si cambian los proveedores o las cookies

### Persistencia de los cambios del panel
El disco de Render en el plan gratuito es efímero. Con la variable `PORTFOLIO_GITHUB_TOKEN`, cada guardado crea un commit en `master` con los proyectos, archivos y backups, y Render se redespliega con ellos. Sin ella, lo guardado desde el panel se pierde al reiniciar el servicio.

El token se crea en GitHub (*Settings > Developer settings > Fine-grained tokens*), limitado a este repositorio y con el permiso *Contents: Read and write*. Si `projects.js` se ha editado en el repositorio y el servidor aún no tiene esa versión, el panel avisa en lugar de sobrescribirla.

Después de cambios hechos desde el panel, ejecuta `git pull` antes de seguir trabajando en local.

---

## Testing Strategy

### Tests Automáticos

```bash
npm run lint   # ESLint
npm test       # Tests de la API de administración (node --test)
```

GitHub Actions ejecuta ambos y el build en cada push (`.github/workflows/ci.yml`).

### Development Testing

#### Manual Testing Checklist:
- [ ] **Responsive design** en todos los breakpoints
- [ ] **Cross-browser compatibility** (Chrome, Firefox, Safari, Edge)
- [ ] **Performance** en dispositivos móviles
- [ ] **Accessibility** con screen readers
- [ ] **SEO** con herramientas de audit

#### Admin Panel Testing:
- [ ] **CRUD operations** para proyectos
- [ ] **File uploads** de todos los tipos
- [ ] **Error handling** con archivos inválidos
- [ ] **Backup creation** y recovery
- [ ] **Cleanup functions** al eliminar proyectos

### Production Validation

#### Pre-deployment checks:
```bash
# Build sin errores
npm run build

# Verificar sitemap generado
ls dist/sitemap.xml

# Validar HTML generado
npm run postbuild  # react-snap

# Test local del build
npm run preview
```

---

## Analytics y Monitoring

### Performance Metrics

#### Core Web Vitals:
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

#### Custom Metrics:
- **Time to Interactive** en páginas de proyecto
- **Demo load time** para componentes interactivos
- **Image loading performance** con lazy loading

### Error Monitoring

#### Client-side Error Handling:
```jsx
// Error Boundaries para componentes críticos
class ProjectErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    console.error('Project component error:', error, errorInfo);
  }
}
```

#### Server-side Logging:
```javascript
// Structured logging en operations críticas
app.post('/api/admin/save-projects', async (req, res) => {
  try {
    console.log('Proyectos guardados correctamente');
  } catch (error) {
    console.error('Error en save-projects:', error);
  }
});
```

---

## Troubleshooting Guide

### Problemas Comunes

#### Build Errors:
```bash
# Error: "Could not resolve import"
# Solución: Verificar paths y exports en modules

# Error: "Failed to parse source map"
# Solución: Limpiar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

#### Admin Panel Issues:
```bash
# Error: "Cannot connect to server"
# Verificar que admin-server esté corriendo
npm run check-server

# Error: "File upload failed"
# Verificar permisos de directorio y tamaño de archivo
```

#### Deployment Problems:
```bash
# GitHub Pages no actualiza
# Forzar rebuild
git commit --allow-empty -m "Force rebuild"
git push origin master

# 404 en rutas SPA
# Verificar que 404.html existe y es idéntico a index.html
```

### Debug Modes

#### Development Debugging:
```javascript
// Enable verbose logging
localStorage.setItem('debug', 'marco-portfolio:*');

// React DevTools profiling
// Chrome Extension: React Developer Tools

// Vite debugging
DEBUG=vite:* npm run dev
```

---

## Recursos y Referencias

### Dependencies Documentation

#### Core Dependencies:
- [React 19 Docs](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [React Router v6](https://reactrouter.com/)
- [CodeMirror 6](https://codemirror.net/docs/)

#### Dev Dependencies:
- [Express.js Guide](https://expressjs.com/)
- [Multer Documentation](https://github.com/expressjs/multer)
- [React Helmet Async](https://github.com/staylor/react-helmet-async)

### Best Practices Applied

#### React Patterns:
- **Composition over inheritance**
- **Custom hooks** para lógica reutilizable
- **Context API** para estado global
- **Error boundaries** para manejo de errores

#### Performance Patterns:
- **Lazy loading** de componentes y assets
- **Memoization** con React.memo y useMemo
- **Virtualization** para listas largas
- **Code splitting** por rutas

#### CSS Architecture:
- **CSS Variables** para theming
- **Component-scoped styles**
- **Mobile-first** responsive design
- **Utility classes** para spacing y layout

---

## Roadmap y Extensibilidad

### Arquitectura Escalable

#### Para Clientes Futuros:
- **Template system** para diferentes industries
- **Multi-tenant** admin panel
- **Theme customization** engine
- **Plugin architecture** para funcionalidades extra

#### Posibles Mejoras:
- **Authentication system** para admin remoto
- **Database integration** (PostgreSQL/MongoDB)
- **CDN integration** para assets
- **Advanced analytics** dashboard

### Migration Guide

#### De local a cloud:
1. **Containerize** con Docker
2. **Database migration** para projects.js
3. **File storage** to AWS S3/Cloudinary
4. **Deploy** en Vercel/Netlify/Railway

#### Template creation:
1. **Extract** hardcoded values a config
2. **Create** industry-specific variants
3. **Setup** automated deployment pipeline
4. **Document** customization process

---

## Checklist de Implementación

### Setup Inicial
- [ ] **Clone/fork** del repositorio base
- [ ] **Install dependencies**: `npm install`
- [ ] **Configure** variables de entorno
- [ ] **Setup** custom domain (si aplica)

### Customización
- [ ] **Update** colors en `variables.css`
- [ ] **Replace** content en `projects.js`
- [ ] **Customize** about page content
- [ ] **Add** custom favicon y assets

### Testing
- [ ] **Test** admin panel functionality
- [ ] **Verify** responsive design
- [ ] **Check** performance metrics
- [ ] **Validate** SEO implementation

### Deployment
- [ ] **Configure** GitHub Pages
- [ ] **Setup** custom domain DNS
- [ ] **Verify** build process
- [ ] **Test** production site

---

## Conclusión

Este portfolio representa una solución completa y escalable para desarrolladores que necesitan tanto un portfolio profesional como un sistema de gestión de contenido personalizado. La arquitectura modular permite fácil customización para diferentes necesidades de clientes, mientras que el sistema de administración proporciona autonomía total en la gestión de contenido.

### Valor Competitivo:
- **Sistema completo** frontend + backend + admin
- **Deployment gratuito** en GitHub Pages
- **Performance optimizado** con técnicas modernas
- **SEO-friendly** con pre-renderizado
- **Maintenance automated** con limpieza de archivos

### Aplicabilidad:
- **Portfolio personal** de desarrolladores
- **Agencies** pequeñas y medianas
- **Freelancers** que necesitan presencia profesional
- **Startups** con presupuesto limitado para CMS

Este documento sirve como referencia completa para implementar, customizar y mantener el sistema en proyectos futuros.

---

*Documentación técnica generada para Marco Portfolio - Versión 1.0*  
*Última actualización: Agosto 2025*
