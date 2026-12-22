import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import { promises as fs } from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const SERVER_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_DIR = path.join(SERVER_DIR, '..', '..');
const PORT = 3989;
const GITHUB_PORT = 3988;
const PROJECTS = 'src/data/projects.js';
const DEMOS = ['cinevision', 'crealab', 'portfolio'].map((name) => `src/data/demos/${name}-demo.js`);

let root;
let server;
let github;
let token;
let failing = false;
let blobs;
let files; // Contenido del repositorio simulado: ruta -> sha
let commits;

const store = (content) => {
  const sha = crypto.createHash('sha1').update(`blob ${content.length}\0`).update(content).digest('hex');
  blobs.set(sha, content);
  return sha;
};

// Parte de la API de GitHub que usa el servidor
const startGitHub = () => {
  let pending;
  const routes = {
    'GET ref/heads/master': () => ({ object: { sha: `c${commits.length}` } }),
    'GET commits': () => ({ tree: { sha: 'arbol' } }),
    'GET trees': () => ({ tree: [...files].map(([file, sha]) => ({ path: file, sha, type: 'blob' })) }),
    'POST blobs': ({ content }) => ({ sha: store(Buffer.from(content, 'base64')) }),
    'POST trees': ({ tree }) => { pending = { tree }; return { sha: 'nuevo' }; },
    'POST commits': ({ message, parents }) => {
      assert.deepEqual(parents, [`c${commits.length}`]);
      pending.message = message;
      return { sha: `c${commits.length + 1}` };
    },
    'PATCH refs/heads/master': ({ force }) => {
      assert.equal(force, false);
      for (const { path: file, sha } of pending.tree) sha ? files.set(file, sha) : files.delete(file);
      commits.push(pending);
      return {};
    }
  };
  github = http.createServer(async (req, res) => {
    let body = '';
    for await (const chunk of req) body += chunk;
    const route = `${req.method} ${req.url.replace('/repos/yo/web/git/', '')}`;
    const handler = Object.entries(routes).find(([key]) => route.startsWith(key))?.[1];
    const isAuthorized = req.headers.authorization === 'Bearer token-de-test';
    if (failing || !handler || !isAuthorized) return res.writeHead(500).end('{}');
    res.end(JSON.stringify(handler(body && JSON.parse(body))));
  });
  return new Promise((resolve) => github.listen(GITHUB_PORT, resolve));
};

const save = async (body) => {
  const response = await fetch(`http://localhost:${PORT}/api/admin/save-projects`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  assert.equal(response.status, 200);
  return (await response.json()).sync;
};

const project = (id, slug, extra) => ({
  id, slug, title: slug, titleMin: slug, finished: true, description: 'd', keywords: 'k',
  previewImage: `img/${slug}.webp`, ...extra
});
const remoteFile = (file) => blobs.get(files.get(file))?.toString('utf8');

before(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'portfolio-github-'));
  blobs = new Map();
  files = new Map();
  commits = [];
  const add = async (file, content) => {
    await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await fs.writeFile(path.join(root, file), content);
    files.set(file, store(Buffer.from(content)));
  };
  const fixture = await fs.readFile(path.join(SERVER_DIR, 'test', 'projects.fixture.txt'), 'utf8');
  await add(PROJECTS, fixture.replace(/\r\n/g, '\n'));
  for (const demo of DEMOS) await add(demo, await fs.readFile(path.join(REPO_DIR, demo), 'utf8'));
  await add('README.md', 'no se toca');
  await add('public/img/uno.webp', 'imagen uno');

  await startGitHub();
  server = spawn(process.execPath, ['server.js'], {
    cwd: SERVER_DIR,
    env: {
      ...process.env, PORT: String(PORT), ADMIN_PIN: 'pin', JWT_SECRET: 'secreto', CONTENT_ROOT: root,
      PORTFOLIO_GITHUB_TOKEN: 'token-de-test', GITHUB_REPO: 'yo/web', GITHUB_BRANCH: 'master',
      GITHUB_API_URL: `http://localhost:${GITHUB_PORT}`
    },
    stdio: ['ignore', 'pipe', 'ignore']
  });
  await new Promise((resolve, reject) => {
    server.stdout.on('data', (chunk) => String(chunk).includes('INICIADO') && resolve());
    server.on('exit', (code) => reject(new Error(`El servidor terminó con código ${code}`)));
  });
  const login = await fetch(`http://localhost:${PORT}/api/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"pin":"pin"}'
  });
  token = (await login.json()).token;
});

after(async () => {
  server?.kill();
  github?.close();
  await fs.rm(root, { recursive: true, force: true });
});

test('guardar crea un commit solo con lo que ha cambiado', async () => {
  await fs.writeFile(path.join(root, 'public/img/dos.webp'), 'imagen dos');
  const web = [project(1, 'uno'), project(2, 'dos')];
  assert.deepEqual(await save({ projects: { web, games: [] } }), { ok: true });
  assert.equal(commits.length, 1);
  assert.deepEqual(commits[0].tree.map((item) => item.path).sort(), ['public/img/dos.webp', PROJECTS]);
  assert.match(remoteFile(PROJECTS), /slug: "dos"/);
});

test('guardar sin cambios no crea commits', async () => {
  const web = [project(1, 'uno'), project(2, 'dos')];
  assert.deepEqual(await save({ projects: { web, games: [] } }), { ok: true });
  assert.equal(commits.length, 1);
});

test('eliminar borra los archivos del repositorio y conserva el backup', async () => {
  const body = { projects: { web: [project(1, 'uno')], games: [] }, deletedProject: project(2, 'dos') };
  assert.deepEqual(await save(body), { ok: true });
  assert.equal(files.has('public/img/dos.webp'), false);
  const backups = [...files.keys()].filter((file) => file.startsWith('admin/backups/'));
  assert.equal(backups.length, 2); // Metadatos e imagen
  assert.equal(remoteFile('README.md'), 'no se toca');
});

test('si GitHub falla, se guarda en el servidor, se avisa y se recupera después', async () => {
  const projects = { web: [project(1, 'uno', { description: 'nueva' })], games: [] };
  failing = true;
  const sync = await save({ projects });
  failing = false;
  assert.equal(sync.ok, false);
  assert.match(await fs.readFile(path.join(root, PROJECTS), 'utf8'), /description: "nueva"/);
  assert.deepEqual(await save({ projects }), { ok: true });
  assert.match(remoteFile(PROJECTS), /description: "nueva"/);
});

test('no pisa una versión más reciente del repositorio', async () => {
  files.set(PROJECTS, store(Buffer.from('editado a mano')));
  const sync = await save({ projects: { web: [project(1, 'uno')], games: [] } });
  assert.equal(sync.ok, false);
  assert.match(sync.error, /más recientes/);
  assert.equal(remoteFile(PROJECTS), 'editado a mano');
});
