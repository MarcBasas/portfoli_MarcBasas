import path from 'path';
import { fileURLToPath } from 'url';
import { config } from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// En producción (Render) las variables llegan del entorno; en local, de admin/server/.env
config({ path: path.join(__dirname, '.env') });

// Raíz del contenido editable. Se puede sobreescribir para apuntar a un disco
// persistente o, en los tests, a una carpeta temporal.
const CONTENT_ROOT = process.env.CONTENT_ROOT
  ? path.resolve(process.env.CONTENT_ROOT)
  : path.join(__dirname, '..', '..');

export const PATHS = {
  root: CONTENT_ROOT,
  public: path.join(CONTENT_ROOT, 'public'),
  demos: path.join(CONTENT_ROOT, 'src', 'data', 'demos'),
  projectsFile: path.join(CONTENT_ROOT, 'src', 'data', 'projects.js'),
  backups: path.join(CONTENT_ROOT, 'admin', 'backups')
};

// URL pública de este servidor: es la base de los archivos subidos desde el panel
export const PUBLIC_SERVER_URL = (
  process.env.PUBLIC_SERVER_URL || 'https://portfolio-admin-server-76sn.onrender.com'
).replace(/\/+$/, '');

// Repositorio donde se guardan los cambios del panel. El nombre de la variable es propio para
// no usar por accidente el GITHUB_TOKEN que tengas en tu ordenador.
export const GITHUB = {
  token: process.env.PORTFOLIO_GITHUB_TOKEN,
  repo: process.env.GITHUB_REPO || 'MarcBasas/portfoli_MarcBasas',
  branch: process.env.GITHUB_BRANCH || 'master',
  apiUrl: process.env.GITHUB_API_URL || 'https://api.github.com'
};

// Orígenes que pueden usar el login y el panel desde el navegador
export const ALLOWED_ORIGINS = (
  process.env.ALLOWED_ORIGINS ||
  'https://www.marcbasas.com,https://marcbasas.com,http://localhost:5173,http://localhost:4173'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
