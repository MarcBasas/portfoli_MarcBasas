import { promises as fs } from 'fs';
import path from 'path';
import { parse } from 'acorn';
import { PATHS, PUBLIC_SERVER_URL } from './config.js';

// Error causado por datos incorrectos del cliente: se responde con 400, no con 500
export class ValidationError extends Error {
  constructor(message, details) {
    super(message);
    this.details = details;
  }
}

const SLUG_PATTERN = /^[\w-]+$/;
const DEMO_FILE_PATTERN = /^[\w-]+\.js$/;
const UPLOADED_FILE_PATTERN = /-\d{13}\.\w+$/; // nombre-<Date.now()>.ext

// ===== RUTAS DE ARCHIVOS =====

// Reduce cualquier referencia (BASE + "img/x", "/img/x", "https://.../img/x") a
// "img/x" o "vids/x". Devuelve null si no apunta a un archivo de esas carpetas.
export const toMediaPath = (value) => {
  if (typeof value !== 'string') return null;
  const mediaPath = value.match(/(?:^|[/"])((?:img|vids)\/[^\\"]+)"?$/)?.[1];
  const isSafe = mediaPath?.split('/').every((part) => part && part !== '.' && part !== '..');
  return isSafe ? mediaPath : null;
};

// ===== DEMOS =====

const staticString = (node) => {
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value;
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) {
    return node.quasis[0].value.cooked;
  }
  return null;
};

// Analiza un archivo demo SIN ejecutarlo: evaluar código subido por HTTP
// permitiría tomar el control del servidor.
export const parseDemo = (source) => {
  let ast;
  try {
    ast = parse(source, { ecmaVersion: 'latest', sourceType: 'module' });
  } catch (error) {
    throw new ValidationError(
      `Error de sintaxis en el archivo demo: ${error.message}`,
      'Comprueba que el código JavaScript sea válido'
    );
  }

  const declaration = ast.body.find(
    (node) => node.type === 'ExportNamedDeclaration' && node.declaration?.kind === 'const'
  )?.declaration.declarations[0];

  if (declaration?.id.type !== 'Identifier' || declaration.init?.type !== 'ObjectExpression') {
    throw new ValidationError(
      'El archivo debe tener un export válido (export const nombreDemo = {...})',
      'Formato esperado: export const miDemo = { html: "...", css: "...", js: "..." }'
    );
  }

  const values = {};
  for (const property of declaration.init.properties) {
    if (property.type !== 'Property' || property.computed) continue;
    values[property.key.name ?? property.key.value] = staticString(property.value);
  }

  if (!values.html || !values.css || !values.js) {
    throw new ValidationError(
      'El objeto demo debe tener las propiedades: html, css, js',
      'Cada una debe ser un texto no vacío, sin interpolaciones ${...}'
    );
  }

  return { exportName: declaration.id.name };
};

// Lista los demos del disco: [{ file, module, exportName }]
export const listDemos = async () => {
  let files = [];
  try {
    files = (await fs.readdir(PATHS.demos)).filter((file) => file.endsWith('.js'));
  } catch (error) {
    console.warn('No se pudo leer directorio de demos:', error.message);
  }

  const demos = [];
  for (const file of files) {
    try {
      const { exportName } = parseDemo(await fs.readFile(path.join(PATHS.demos, file), 'utf8'));
      demos.push({ file, module: path.parse(file).name, exportName });
    } catch (error) {
      console.warn(`DEMO IGNORADO: ${file} - ${error.message}`);
    }
  }
  return demos;
};

// Valida y guarda un demo. Nada se escribe hasta que la validación termina, para
// que un archivo incorrecto no pise un demo existente.
export const saveDemo = async (fileName, source) => {
  if (!DEMO_FILE_PATTERN.test(fileName)) {
    throw new ValidationError(
      'El nombre del archivo demo solo puede contener letras, números, guiones y guiones bajos'
    );
  }

  const { exportName } = parseDemo(source);
  const conflict = (await listDemos()).find(
    (demo) => demo.exportName === exportName && demo.file !== fileName
  );
  if (conflict) {
    throw new ValidationError(`El export "${exportName}" ya existe en ${conflict.file}`);
  }

  await fs.mkdir(PATHS.demos, { recursive: true });
  await fs.writeFile(path.join(PATHS.demos, fileName), source, 'utf8');
  return { exportName };
};

// Referencias { idProyecto: exportDelDemo } del projects.js actual. El panel devuelve
// los demos ya resueltos ({ html, css, js }), así que el nombre se recupera de aquí.
export const readDemoReferences = async () => {
  const references = {};
  try {
    const content = await fs.readFile(PATHS.projectsFile, 'utf8');
    let id = null;
    for (const line of content.split('\n')) {
      id = line.match(/^ {6}id: (\d+),/)?.[1] ?? id;
      const files = line.match(/^ {6}files: ([\w$]+),/);
      if (files && id) references[id] = files[1];
    }
  } catch (error) {
    console.warn('No se pudieron leer las referencias de demos:', error.message);
  }
  return references;
};

// Encuentra el demo de un proyecto por nombre, por referencia previa o por slug
export const findDemo = (project, demos, references) => {
  if (!project.files) return undefined;
  if (typeof project.files === 'string') {
    return demos.find((demo) => demo.exportName === project.files);
  }

  const slug = String(project.slug).toLowerCase();
  const compactSlug = slug.replace(/-/g, '');
  return (
    demos.find((demo) => demo.exportName === references[project.id]) ??
    demos.find(({ module }) => {
      const name = module.toLowerCase();
      return name.includes(slug) || name === `${compactSlug}demo` || name === `${slug}demo`;
    })
  );
};

// ===== GENERACIÓN DE projects.js =====

// Literal de texto seguro. Se escapa "};" porque el frontend ya desplegado usa esa
// secuencia para encontrar el final del objeto.
const toLiteral = (value) => JSON.stringify(String(value ?? '')).replace(/\};/g, '}\\u003b');

const mediaLiteral = (value, field, title) => {
  const mediaPath = toMediaPath(value);
  if (!mediaPath && /^https?:\/\//i.test(value)) return toLiteral(value); // Archivo externo
  if (!mediaPath) {
    throw new ValidationError(
      `Ruta no válida en "${field}" del proyecto ${title}`,
      'Debe estar dentro de img/ o vids/'
    );
  }
  return UPLOADED_FILE_PATTERN.test(mediaPath)
    ? toLiteral(`${PUBLIC_SERVER_URL}/${mediaPath}`)
    : `BASE + ${toLiteral(mediaPath)}`;
};

// Solo http(s) o rutas internas: evita enlaces javascript: en la web pública
const linkLiteral = (value, field, title) => {
  if (!/^(https?:\/\/|\/(?!\/))/i.test(value)) {
    throw new ValidationError(`URL no válida en "${field}" del proyecto ${title}`);
  }
  return toLiteral(value);
};

const formatProject = (project, demos, references) => {
  if (!project || !Number.isSafeInteger(project.id)) {
    throw new ValidationError('Todos los proyectos deben tener un id numérico');
  }
  if (typeof project.slug !== 'string' || !SLUG_PATTERN.test(project.slug)) {
    throw new ValidationError(
      `Slug no válido en el proyecto ${project.title}`,
      'Solo letras, números, guiones y guiones bajos'
    );
  }

  const { title } = project;
  const fields = [['id', project.id]];
  if (project.category) fields.push(['category', toLiteral(project.category)]);
  fields.push(
    ['title', toLiteral(title)],
    ['titleMin', toLiteral(project.titleMin)],
    ['slug', toLiteral(project.slug)],
    ['finished', Boolean(project.finished)],
    ['description', toLiteral(project.description)],
    ['previewImage', mediaLiteral(project.previewImage, 'previewImage', title)]
  );
  if (project.video) fields.push(['video', mediaLiteral(project.video, 'video', title)]);
  if (project.poster) fields.push(['poster', mediaLiteral(project.poster, 'poster', title)]);
  if (project.url) fields.push(['url', linkLiteral(project.url, 'url', title)]);
  if (project.git) fields.push(['git', linkLiteral(project.git, 'git', title)]);
  if (project.playable !== undefined) fields.push(['playable', Boolean(project.playable)]);
  if (project.files) {
    const demo = findDemo(project, demos, references);
    if (!demo) throw new ValidationError(`No se encontró el demo del proyecto ${title}`);
    fields.push(['files', demo.exportName]);
  }
  fields.push(['keywords', toLiteral(project.keywords)]);

  return `    {\n${fields.map(([key, value]) => `      ${key}: ${value}`).join(',\n')}\n    }`;
};

export const buildProjectsFile = (projects, demos, references) => {
  if (!Array.isArray(projects?.web) || !Array.isArray(projects?.games)) {
    throw new ValidationError('Los datos de proyectos deben incluir las listas web y games');
  }

  const formatList = (list) =>
    list.map((project) => formatProject(project, demos, references)).join(',\n');

  // Solo se importan los demos en uso: el de un proyecto eliminado se borra del disco
  const usedDemos = new Set(
    [...projects.web, ...projects.games].map((project) => findDemo(project, demos, references))
  );
  const imports = demos
    .filter((demo) => usedDemos.has(demo))
    .map(({ exportName, module }) => `import { ${exportName} } from './demos/${module}';`)
    .join('\n');

  return `${imports}
// Fallback si no existe import.meta.env
const BASE = typeof import.meta !== 'undefined' && import.meta.env
  ? import.meta.env.BASE_URL
  : '';


export const projects = {
  web: [
${formatList(projects.web)}
  ],
  games: [
${formatList(projects.games)}
  ]
};
`;
};

// Escritura atómica: un corte a medias no deja projects.js corrupto
export const writeProjectsFile = async (content) => {
  const temporaryFile = `${PATHS.projectsFile}.tmp`;
  await fs.writeFile(temporaryFile, content, 'utf8');
  await fs.rename(temporaryFile, PATHS.projectsFile);
};
