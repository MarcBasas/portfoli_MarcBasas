import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseProjects } from '../../../src/data/parseProjects.js';

const SERVER_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_DIR = path.join(SERVER_DIR, '..', '..');
const PORT = 3999;
const URL_BASE = `http://localhost:${PORT}`;
const PIN = 'pin-de-test';

let root;
let server;
let token;

const demoSource = (name, html = '<p>hola</p>') =>
  `export const ${name} = { html: \`${html}\`, css: "p{}", js: "1;" };\n`;

const api = async (route, { method = 'POST', body, auth = true, headers = {} } = {}) => {
  const isForm = body instanceof FormData;
  const response = await fetch(URL_BASE + route, {
    method,
    headers: {
      ...(auth && { Authorization: `Bearer ${token}` }),
      ...(body && !isForm && { 'Content-Type': 'application/json' }),
      ...headers
    },
    body: isForm ? body : body && JSON.stringify(body)
  });
  return { status: response.status, headers: response.headers, data: await response.json() };
};

const upload = (route, field, name, content, type) => {
  const form = new FormData();
  form.append(field, new Blob([content], { type }), name);
  return api(route, { body: form });
};

const exists = (...parts) => fs.access(path.join(root, ...parts)).then(() => true, () => false);

// Igual que el navegador: descarga projects.js y resuelve los demos a su contenido
const loadProjects = async () => {
  const source = await (await fetch(`${URL_BASE}/api/projects`)).text();
  const demo = { html: '<p>', css: 'p{}', js: '1;' };
  const demos = { cinevisionDemo: demo, crealabDemo: demo, portfolioDemo: demo, nuevoDemo: demo };
  return { source, projects: parseProjects(source, demos, '/') };
};

before(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'portfolio-admin-'));
  await fs.mkdir(path.join(root, 'public', 'img'), { recursive: true });
  await fs.cp(path.join(REPO_DIR, 'src', 'data'), path.join(root, 'src', 'data'), { recursive: true });
  // El test no depende del contenido real: parte siempre de los mismos proyectos
  await fs.copyFile(
    path.join(SERVER_DIR, 'test', 'projects.fixture.txt'),
    path.join(root, 'src', 'data', 'projects.js')
  );

  server = spawn(process.execPath, ['server.js'], {
    cwd: SERVER_DIR,
    env: {
      ...process.env,
      PORT: String(PORT),
      ADMIN_PIN: PIN,
      JWT_SECRET: 'secreto-de-test',
      SESSION_DURATION_HOURS: '1',
      CONTENT_ROOT: root
    },
    stdio: ['ignore', 'pipe', 'inherit']
  });
  await new Promise((resolve, reject) => {
    server.stdout.on('data', (chunk) => String(chunk).includes('INICIADO') && resolve());
    server.on('exit', (code) => reject(new Error(`El servidor terminó con código ${code}`)));
  });

  const login = await api('/api/auth/login', { body: { pin: PIN }, auth: false });
  assert.equal(login.status, 200);
  assert.equal(login.data.expiresIn, 3600 * 1000);
  token = login.data.token;
});

after(async () => {
  server?.kill();
  await fs.rm(root, { recursive: true, force: true });
});

test('los endpoints del panel exigen un token válido', async () => {
  assert.equal((await api('/api/admin/backups', { method: 'GET', auth: false })).status, 401);
  const forged = { Authorization: 'Bearer abc.def.ghi' };
  assert.equal((await api('/api/admin/backups', { method: 'GET', headers: forged })).status, 403);
  assert.equal((await api('/api/auth/validate')).status, 200);
});

test('CORS: proyectos públicos, panel solo desde la web', async () => {
  const headers = { Origin: 'https://otra-web.example' };
  const login = await api('/api/auth/login', { body: { pin: PIN }, auth: false, headers });
  assert.equal(login.headers.get('access-control-allow-origin'), null);
  const web = { Origin: 'https://www.marcbasas.com' };
  const allowed = await api('/api/auth/login', { body: { pin: PIN }, auth: false, headers: web });
  assert.equal(allowed.headers.get('access-control-allow-origin'), web.Origin);
  const health = await api('/api/health', { method: 'GET', headers });
  assert.equal(health.headers.get('access-control-allow-origin'), '*');
});

test('guardar sin cambios conserva los datos y las referencias a demos', async () => {
  const before = await loadProjects();
  const { status } = await api('/api/admin/save-projects', { body: { projects: before.projects } });
  assert.equal(status, 200);
  const saved = await loadProjects();
  assert.deepEqual(saved.projects, before.projects);
  assert.match(saved.source, /slug: "cinevision-studios"[\s\S]*?files: cinevisionDemo/);
});

test('el texto del formulario no puede romper projects.js ni inyectar código', async () => {
  const { projects } = await loadProjects();
  const description = 'Dice "hola"\n\\ con }; y ${x} ", url: alert(1), x: "';
  projects.web[0] = { ...projects.web[0], description, keywords: undefined };
  const { status } = await api('/api/admin/save-projects', { body: { projects } });
  assert.equal(status, 200);
  const saved = (await loadProjects()).projects.web[0];
  assert.equal(saved.description, description);
  assert.equal(saved.keywords, '');
});

test('los datos no válidos se rechazan sin modificar projects.js', async () => {
  const { source, projects } = await loadProjects();
  const invalid = [
    { url: 'javascript:alert(1)' },
    { slug: '../../x' },
    { id: '1, x: alert(1)' },
    { previewImage: 'img/../../package.json' }
  ];
  for (const change of invalid) {
    const web = [{ ...projects.web[0], ...change }];
    const { status } = await api('/api/admin/save-projects', { body: { projects: { ...projects, web } } });
    assert.equal(status, 400, JSON.stringify(change));
  }
  assert.equal((await loadProjects()).source, source);
});

test('imágenes: se suben, se sirven y se enlazan al servidor público', async () => {
  const image = await upload('/api/admin/upload-image', 'image', 'Mi Foto.PNG', 'x', 'image/png');
  assert.equal(image.status, 200);
  assert.match(image.data.path, /^img\/mi-foto-\d{13}\.png$/);
  assert.equal((await fetch(`${URL_BASE}/${image.data.path}`)).status, 200);

  const { projects } = await loadProjects();
  projects.web[0].previewImage = image.data.path;
  await api('/api/admin/save-projects', { body: { projects } });
  const saved = (await loadProjects()).projects.web[0].previewImage;
  assert.equal(saved, `https://portfolio-admin-server-76sn.onrender.com/${image.data.path}`);

  const wrong = await upload('/api/admin/upload-image', 'image', 'a.html', 'x', 'text/html');
  assert.equal(wrong.status, 400);
  assert.match(wrong.data.error, /Solo se permiten archivos de imagen/);
});

test('demos: se validan sin ejecutarse y no pisan archivos si fallan', async () => {
  const flag = path.join(root, 'ejecutado').replace(/\\/g, '/');
  const malicious = `export const x = { html: process.getBuiltinModule('fs').writeFileSync('${flag}', ''), css: 'a', js: 'b' };`;
  const rejected = await upload('/api/admin/upload-demo', 'demoFile', 'crealab-demo.js', malicious, 'text/javascript');
  assert.equal(rejected.status, 400);
  assert.equal(await exists('ejecutado'), false);
  assert.match(await fs.readFile(path.join(root, 'src/data/demos/crealab-demo.js'), 'utf8'), /crealabDemo/);

  const accepted = await upload('/api/admin/upload-demo', 'demoFile', 'mi-nuevo-demo.js', demoSource('nuevoDemo'), 'text/javascript');
  assert.equal(accepted.status, 200);
  assert.equal(accepted.data.exportName, 'nuevoDemo');
});

test('eliminar y restaurar un proyecto recupera datos y archivos', async () => {
  await fs.writeFile(path.join(root, 'public/img/nuevo.webp'), 'imagen');
  const { projects } = await loadProjects();
  const project = {
    id: 50, category: 'demo', title: 'Nuevo', titleMin: 'Nuevo', slug: 'nuevo', finished: true,
    description: 'd', previewImage: 'img/nuevo.webp', files: 'nuevoDemo', keywords: 'k'
  };
  const created = await api('/api/admin/save-projects', {
    body: { projects: { ...projects, web: [...projects.web, project] } }
  });
  assert.equal(created.status, 200);

  const deletedProject = (await loadProjects()).projects.web.at(-1);
  const deleted = await api('/api/admin/save-projects', { body: { projects, deletedProject } });
  assert.equal(deleted.status, 200);
  assert.equal(await exists('public/img/nuevo.webp'), false);
  assert.equal(await exists('src/data/demos/mi-nuevo-demo.js'), false);
  assert.doesNotMatch((await loadProjects()).source, /nuevoDemo/);

  const restored = await api(`/api/admin/backups/${deleted.data.backup.backupId}/restore`);
  assert.equal(restored.status, 200);
  assert.equal(restored.data.project.files, 'nuevoDemo');
  assert.equal(await exists('public/img/nuevo.webp'), true);
  assert.equal(await exists('src/data/demos/mi-nuevo-demo.js'), true);
});

test('al eliminar se conservan los archivos que usa otro proyecto', async () => {
  await fs.writeFile(path.join(root, 'public/img/compartida.webp'), 'imagen');
  const { projects } = await loadProjects();
  projects.web[0].previewImage = 'img/compartida.webp';
  const deletedProject = { ...projects.web[0], id: 60, slug: 'copia', files: undefined };
  const { status } = await api('/api/admin/save-projects', { body: { projects, deletedProject } });
  assert.equal(status, 200);
  assert.equal(await exists('public/img/compartida.webp'), true);
});

test('los ids de backup no permiten salir de la carpeta', async () => {
  const route = `/api/admin/backups/${encodeURIComponent('../../src')}`;
  assert.equal((await api(route, { method: 'DELETE' })).status, 400);
  assert.equal(await exists('src/data/projects.js'), true);
});

// El último: agota los intentos de login
test('el login se bloquea tras varios intentos fallidos', async () => {
  const attempt = () => api('/api/auth/login', { body: { pin: 'mal' }, auth: false });
  for (let i = 0; i < 10; i += 1) assert.equal((await attempt()).status, 401);
  assert.equal((await attempt()).status, 429);
});
