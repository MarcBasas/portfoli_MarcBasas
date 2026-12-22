import { projects as staticProjects } from './projects.js';
import { parseProjects } from './parseProjects.js';
import { ADMIN_SERVER_URL } from '../utils/config.js';

// Demos incluidos en el build, por nombre de export
const demos = Object.assign({}, ...Object.values(import.meta.glob('./demos/*.js', { eager: true })));

// Cache para evitar múltiples peticiones
let cachedProjects = null;
let lastFetchTime = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutos

/**
 * Carga proyectos dinámicamente desde el servidor con fallback estático
 * @param {boolean} forceRefresh - Forzar actualización ignorando cache
 * @returns {Promise<Object>} Objeto con proyectos web y games
 */
export const loadProjects = async (forceRefresh = false) => {
  // Si hay cache válido y no se fuerza refresh, usar cache
  if (!forceRefresh && cachedProjects && (Date.now() - lastFetchTime) < CACHE_DURATION) {
    return cachedProjects;
  }

  try {
    // Endpoint público. El parámetro t evita cualquier cache intermedia
    const response = await fetch(`${ADMIN_SERVER_URL}/api/projects?t=${Date.now()}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      throw new Error(`Error del servidor: ${response.status}`);
    }

    cachedProjects = parseProjects(await response.text(), demos, import.meta.env.BASE_URL);
  } catch (error) {
    console.warn('ERROR CARGANDO DESDE SERVIDOR, USANDO FALLBACK ESTÁTICO:', error.message);

    // Si hay cache, usarlo aunque sea viejo
    if (cachedProjects) return cachedProjects;
    cachedProjects = staticProjects;
  }

  lastFetchTime = Date.now();
  return cachedProjects;
};

/**
 * Función para invalidar el cache manualmente
 */
export const invalidateProjectsCache = () => {
  cachedProjects = null;
  lastFetchTime = 0;
};
