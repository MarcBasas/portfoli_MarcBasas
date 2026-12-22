import crypto from 'crypto';
import { promises as fs } from 'fs';
import path from 'path';
import { GITHUB, PATHS } from './config.js';

// El disco de Render es efímero: cada guardado del panel se convierte en un commit para
// que sobreviva a los reinicios. Sin PORTFOLIO_GITHUB_TOKEN no se hace nada.

const PROJECTS_FILE = 'src/data/projects.js';
const BACKUPS_DIR = 'admin/backups/';

// Identificador que git da a un contenido: permite saber qué ha cambiado sin descargarlo
const gitSha = (content) =>
  crypto.createHash('sha1').update(`blob ${content.length}\0`).update(content).digest('hex');

const readFile = (file) => fs.readFile(path.join(PATHS.root, file)).catch(() => null);

const projectsSha = async () => {
  const content = await readFile(PROJECTS_FILE);
  return content && gitSha(Buffer.from(content.toString('utf8').replace(/\r\n/g, '\n')));
};

// Versión de projects.js con la que este servidor y el repositorio coincidían
let syncedSha = GITHUB.token ? await projectsSha() : null;

const api = async (method, route, body) => {
  const response = await fetch(`${GITHUB.apiUrl}/repos/${GITHUB.repo}/git/${route}`, {
    method,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${GITHUB.token}`,
      'User-Agent': 'portfolio-admin-server'
    },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(60_000)
  });
  if (!response.ok) throw new Error(`GitHub respondió ${response.status} en ${method} ${route}`);
  return response.json();
};

const listBackupFiles = async () => {
  const entries = await fs
    .readdir(PATHS.backups, { recursive: true, withFileTypes: true })
    .catch(() => []);
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) =>
      path.relative(PATHS.root, path.join(entry.parentPath, entry.name)).split(path.sep).join('/')
    );
};

const commitChanges = async ({ message, files, removed }) => {
  const head = (await api('GET', `ref/heads/${GITHUB.branch}`)).object.sha;
  const baseTree = (await api('GET', `commits/${head}`)).tree.sha;
  const { tree } = await api('GET', `trees/${baseTree}?recursive=1`);
  const remote = new Map(tree.filter(({ type }) => type === 'blob').map((item) => [item.path, item.sha]));

  // Si alguien ha editado projects.js en el repositorio, no se pisa su versión
  if (remote.get(PROJECTS_FILE) !== syncedSha) {
    throw new Error('projects.js tiene cambios más recientes en GitHub: vuelve a desplegar el servidor');
  }

  const backups = await listBackupFiles();
  const wanted = new Set([PROJECTS_FILE, ...files, ...backups]);
  const obsolete = [...remote.keys()].filter(
    (file) => !wanted.has(file) && (removed.includes(file) || file.startsWith(BACKUPS_DIR))
  );

  const changes = obsolete.map((file) => ({ path: file, mode: '100644', type: 'blob', sha: null }));
  for (const file of wanted) {
    const content = await readFile(file);
    if (!content || remote.get(file) === gitSha(content)) continue;
    const { sha } = await api('POST', 'blobs', { content: content.toString('base64'), encoding: 'base64' });
    changes.push({ path: file, mode: '100644', type: 'blob', sha });
  }

  if (changes.length > 0) {
    const newTree = await api('POST', 'trees', { base_tree: baseTree, tree: changes });
    const commit = await api('POST', 'commits', { message, tree: newTree.sha, parents: [head] });
    // Sin force: si la rama ha avanzado mientras tanto, falla en lugar de pisarla
    await api('PATCH', `refs/heads/${GITHUB.branch}`, { sha: commit.sha, force: false });
  }
  syncedSha = await projectsSha();
};

let queue = Promise.resolve();

/**
 * Sube al repositorio el estado actual del contenido.
 * @param {{ message: string, files: string[], removed: string[] }} change - Rutas relativas a la raíz
 * @returns {Promise<{ ok: boolean, error?: string } | undefined>} undefined si no está configurado
 */
export const syncToGitHub = (change) => {
  if (!GITHUB.token) return Promise.resolve(undefined);

  // De uno en uno: dos guardados seguidos no deben partir del mismo commit
  const result = queue.then(() => commitChanges(change)).then(
    () => ({ ok: true }),
    (error) => {
      console.error('ERROR GUARDANDO EN GITHUB:', error);
      return { ok: false, error: error.message };
    }
  );
  queue = result;
  return result;
};
