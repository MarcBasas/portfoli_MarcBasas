import crypto from 'crypto';
import express from 'express';
import { promises as fs } from 'fs';
import path from 'path';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import multer from 'multer';
import jwt from 'jsonwebtoken';
import { ALLOWED_ORIGINS, PATHS } from './config.js';
import {
  ValidationError,
  buildProjectsFile,
  findDemo,
  listDemos,
  readDemoReferences,
  saveDemo,
  toMediaPath,
  writeProjectsFile
} from './content.js';
import {
  createProjectBackup,
  listBackups,
  restoreProjectFromBackup,
  cleanupOldBackups,
  deleteBackup,
  isValidBackupId
} from './backup-manager.js';
import { syncToGitHub } from './github-sync.js';

const app = express();

// Configuración de autenticación
const ADMIN_PIN = process.env.ADMIN_PIN;
const JWT_SECRET = process.env.JWT_SECRET;
const SESSION_DURATION_HOURS = parseInt(process.env.SESSION_DURATION_HOURS, 10) || 24;
const PORT = process.env.PORT || 3001;

// Verificar que las variables críticas estén configuradas
if (!ADMIN_PIN) {
  console.error('ERROR: ADMIN_PIN no está configurado');
  console.error('Copia admin/server/.env.example como admin/server/.env y define:');
  console.error('   ADMIN_PIN=tu-pin-secreto');
  process.exit(1);
}

if (!JWT_SECRET) {
  console.error('ERROR: JWT_SECRET no está configurado');
  console.error('Añade a tu archivo .env:');
  console.error('   JWT_SECRET=tu-clave-secreta-muy-larga');
  console.error('Genera una clave segura con:');
  console.error('   node -e "console.log(require(\'crypto\').randomBytes(64).toString(\'hex\'))"');
  process.exit(1);
}

// ===== SISTEMA DE UPLOAD =====

const IMAGE_EXTENSIONS = ['.jpeg', '.jpg', '.png', '.gif', '.webp', '.avif'];
const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov', '.avi', '.mkv'];

const createStorage = (subfolder) => multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(PATHS.public, subfolder);
    fs.mkdir(uploadDir, { recursive: true }).then(() => cb(null, uploadDir), cb);
  },
  filename: (req, file, cb) => {
    // Generar nombre único con timestamp
    const timestamp = Date.now();
    const originalName = file.originalname.toLowerCase();
    const ext = path.extname(originalName);
    const name = path.basename(originalName, ext).replace(/[^a-z0-9]/g, '-');
    cb(null, `${name}-${timestamp}${ext}`);
  }
});

const createFilter = (mimePrefix, extensions, message) => (req, file, cb) => {
  const isAllowed =
    file.mimetype.startsWith(mimePrefix) &&
    extensions.includes(path.extname(file.originalname).toLowerCase());
  cb(isAllowed ? null : new ValidationError(message), isAllowed);
};

// Configuraciones de upload
const uploadImage = multer({
  storage: createStorage('img'),
  fileFilter: createFilter(
    'image/',
    IMAGE_EXTENSIONS,
    'Solo se permiten archivos de imagen (jpeg, jpg, png, gif, webp, avif)'
  ),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

const uploadVideo = multer({
  storage: createStorage('vids'),
  fileFilter: createFilter(
    'video/',
    VIDEO_EXTENSIONS,
    'Solo se permiten archivos de video (mp4, webm, mov, avi, mkv)'
  ),
  limits: { fileSize: 100 * 1024 * 1024 } // 100MB
});

// Los demos se quedan en memoria hasta validarlos: nunca se escriben ni se ejecutan antes
const uploadDemo = multer({
  storage: multer.memoryStorage(),
  fileFilter: createFilter('', ['.js'], 'Solo se permiten archivos .js'),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

// ===== MIDDLEWARES =====

app.disable('x-powered-by');
app.set('trust proxy', 1); // Render está detrás de un proxy: necesario para la IP real
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  next();
});

// Los archivos y los proyectos son públicos; el login y el panel, solo desde la web
const publicCors = cors();
const adminCors = cors({ origin: ALLOWED_ORIGINS });
app.use((req, res, next) => {
  const isPrivate = /^\/api\/(auth|admin)(\/|$)/i.test(req.path);
  (isPrivate ? adminCors : publicCors)(req, res, next);
});

app.use(express.static(PATHS.public));

// Middleware de autenticación para rutas protegidas
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Token de acceso requerido' });
  }

  jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] }, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido o expirado' });
    }
    req.user = user;
    next();
  });
};

// Un PIN corto solo es seguro si no se puede probar por fuerza bruta
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Demasiados intentos. Vuelve a probar en 15 minutos.' }
});

// Comparación en tiempo constante
const isValidPin = (pin) => {
  const digest = (value) => crypto.createHash('sha256').update(value).digest();
  return typeof pin === 'string' && crypto.timingSafeEqual(digest(pin), digest(ADMIN_PIN));
};

// Los endpoints del panel exigen sesión antes de leer el cuerpo de la petición.
// El límite es amplio porque guardar envía también el código de los demos.
app.use('/api/auth', express.json({ limit: '10kb' }));
app.use('/api/admin', authenticateToken, express.json({ limit: '10mb' }));

app.param('backupId', (req, res, next, backupId) => {
  next(isValidBackupId(backupId) ? undefined : new ValidationError('Id de backup no válido'));
});

// ===== FUNCIONES DE LIMPIEZA =====

// Elimina los archivos de un proyecto borrado, salvo los que otro proyecto siga usando
const cleanupProjectFiles = async (projectData, demo, projects, demos, references) => {
  const cleanedFiles = {
    images: [],
    videos: [],
    demos: [],
    posters: []
  };
  const removed = []; // Rutas relativas a la raíz

  const remaining = [...projects.web, ...projects.games];
  const mediaInUse = new Set(
    remaining.flatMap(({ previewImage, video, poster }) => [previewImage, video, poster].map(toMediaPath))
  );
  const isDemoInUse = remaining.some(
    (project) => findDemo(project, demos, references)?.file === demo?.file
  );

  const removeFile = async (filePath, group) => {
    try {
      await fs.unlink(filePath);
      cleanedFiles[group].push(path.basename(filePath));
      removed.push(path.relative(PATHS.root, filePath).split(path.sep).join('/'));
    } catch (error) {
      console.log(`Archivo no eliminado: ${path.basename(filePath)} (${error.code})`);
    }
  };

  const media = [
    ['images', projectData.previewImage],
    ['videos', projectData.video],
    ['posters', projectData.poster]
  ];
  for (const [group, value] of media) {
    const mediaPath = toMediaPath(value);
    if (mediaPath && !mediaInUse.has(mediaPath)) {
      await removeFile(path.join(PATHS.public, mediaPath), group);
    }
  }

  if (demo && !isDemoInUse) {
    await removeFile(path.join(PATHS.demos, demo.file), 'demos');
  }

  console.log('Limpieza completada:', cleanedFiles);
  return { cleanedFiles, removed };
};

// ===== ENDPOINTS DE AUTENTICACIÓN =====

// Endpoint para login con PIN
app.post('/api/auth/login', loginLimiter, (req, res) => {
  const pin = req.body?.pin;

  if (!pin) {
    return res.status(400).json({ error: 'PIN requerido' });
  }

  if (!isValidPin(pin)) {
    console.log(`ACCESO FALLIDO DESDE: ${req.ip}`);
    return res.status(401).json({ error: 'PIN incorrecto' });
  }

  // Generar JWT token
  const token = jwt.sign(
    {
      admin: true,
      timestamp: Date.now()
    },
    JWT_SECRET,
    { algorithm: 'HS256', expiresIn: `${SESSION_DURATION_HOURS}h` }
  );

  console.log('ACCESO AUTORIZADO AL PANEL DE ADMINISTRACION');

  res.json({
    success: true,
    message: 'Autenticación exitosa',
    token,
    expiresIn: SESSION_DURATION_HOURS * 60 * 60 * 1000 // en milisegundos
  });
});

// Endpoint para validar token existente
app.post('/api/auth/validate', authenticateToken, (req, res) => {
  res.json({
    success: true,
    message: 'Token válido',
    user: req.user
  });
});

// Endpoint para logout (client-side)
app.post('/api/auth/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Logout exitoso'
  });
});

// ===== ENDPOINTS PROTEGIDOS =====

// Endpoint para guardar proyectos
app.post('/api/admin/save-projects', async (req, res, next) => {
  try {
    const { projects, deletedProject } = req.body ?? {};

    if (!projects) {
      return res.status(400).json({ error: 'Los datos de proyectos son requeridos' });
    }

    // Generar primero el archivo: si algún dato no es válido, no se toca nada
    const demos = await listDemos();
    const references = await readDemoReferences();
    const fileContent = buildProjectsFile(projects, demos, references);

    // Si se está eliminando un proyecto, hacer backup antes de borrar sus archivos.
    // Si el backup falla se cancela todo, para no perder el proyecto.
    let backupResult = null;
    let deletedDemo;
    if (deletedProject) {
      console.log(`PROYECTO ELIMINADO DETECTADO: ${deletedProject.title}`);
      deletedDemo = findDemo(deletedProject, demos, references);
      const backupId = `backup-${Date.now()}-${deletedProject.slug}`;
      backupResult = await createProjectBackup(deletedProject, backupId, 'delete', deletedDemo);
    }

    await writeProjectsFile(fileContent);
    console.log(`PROYECTOS GUARDADOS: web: ${projects.web.length}, games: ${projects.games.length}`);

    const response = {
      success: true,
      message: 'Proyectos guardados correctamente'
    };

    let removed = [];
    if (deletedProject) {
      const cleanup = await cleanupProjectFiles(deletedProject, deletedDemo, projects, demos, references);
      removed = cleanup.removed;
      response.cleanup = {
        performed: true,
        files: cleanup.cleanedFiles
      };
      response.backup = {
        created: true,
        backupId: backupResult.id,
        timestamp: backupResult.timestamp,
        filesBackedUp: backupResult.files
      };
      await cleanupOldBackups();
    }

    // Archivos que necesitan los proyectos guardados
    const allProjects = [...projects.web, ...projects.games];
    const media = allProjects.flatMap(({ previewImage, video, poster }) =>
      [previewImage, video, poster].map(toMediaPath).filter(Boolean)
    );
    const usedDemos = allProjects.map((project) => findDemo(project, demos, references)).filter(Boolean);
    response.sync = await syncToGitHub({
      message: deletedProject
        ? `Panel: eliminar ${String(deletedProject.title).slice(0, 80)}`
        : 'Panel: guardar proyectos',
      files: [
        ...media.map((file) => `public/${file}`),
        ...usedDemos.map(({ file }) => `src/data/demos/${file}`)
      ],
      removed
    });

    res.json(response);
  } catch (error) {
    next(error);
  }
});

// Endpoint para subir imágenes
app.post('/api/admin/upload-image', uploadImage.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No se envió ninguna imagen' });
  }

  const relativePath = `img/${req.file.filename}`;

  res.json({
    success: true,
    message: 'Imagen subida correctamente',
    fileName: req.file.filename,
    path: relativePath,
    url: `/${relativePath}`
  });
});

// Endpoint para subir videos
app.post('/api/admin/upload-video', uploadVideo.single('video'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No se envió ningún video' });
  }

  const relativePath = `vids/${req.file.filename}`;

  res.json({
    success: true,
    message: 'Video subido correctamente',
    fileName: req.file.filename,
    path: relativePath,
    url: `/${relativePath}`
  });
});

// Endpoint para subir archivos demo
app.post('/api/admin/upload-demo', uploadDemo.single('demoFile'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No se envió ningún archivo' });
    }

    const fileName = req.file.originalname;
    const { exportName } = await saveDemo(fileName, req.file.buffer.toString('utf8'));

    console.log(`DEMO SUBIDO: ${fileName} con export: ${exportName}`);

    res.json({
      success: true,
      message: 'Archivo demo subido correctamente',
      fileName,
      exportName,
      path: `src/data/demos/${fileName}`
    });
  } catch (error) {
    next(error);
  }
});

// ===== ENDPOINTS DE BACKUP =====

// Endpoint para listar todos los backups
app.get('/api/admin/backups', async (req, res, next) => {
  try {
    const backups = await listBackups();

    console.log(`BACKUPS LISTADOS: ${backups.length} encontrados`);

    res.json({
      success: true,
      backups: backups,
      total: backups.length
    });
  } catch (error) {
    next(error);
  }
});

// Endpoint para restaurar un proyecto desde backup
app.post('/api/admin/backups/:backupId/restore', async (req, res, next) => {
  try {
    const { backupId } = req.params;

    console.log(`INICIANDO RESTAURACION DE BACKUP: ${backupId}`);

    const restoreResult = await restoreProjectFromBackup(backupId);

    res.json({
      success: true,
      message: `Proyecto restaurado desde backup ${backupId}`,
      project: restoreResult.project,
      filesRestored: restoreResult.filesRestored,
      backupInfo: {
        id: restoreResult.backupInfo.id,
        timestamp: restoreResult.backupInfo.timestamp,
        operation: restoreResult.backupInfo.operation
      }
    });
  } catch (error) {
    next(error);
  }
});

// Endpoint para eliminar un backup específico
app.delete('/api/admin/backups/:backupId', async (req, res, next) => {
  try {
    const { backupId } = req.params;

    console.log(`ELIMINANDO BACKUP: ${backupId}`);

    const deleteResult = await deleteBackup(backupId);

    res.json({
      success: true,
      message: deleteResult.message
    });
  } catch (error) {
    next(error);
  }
});

// Endpoint para crear backup manual de un proyecto
app.post('/api/admin/backups/create', async (req, res, next) => {
  try {
    const project = req.body?.project;

    if (!project) {
      return res.status(400).json({ error: 'Los datos del proyecto son requeridos' });
    }

    const demo = findDemo(project, await listDemos(), await readDemoReferences());
    const backupId = `manual-${Date.now()}-${project.slug}`;
    const backupResult = await createProjectBackup(project, backupId, 'manual', demo);

    console.log(`BACKUP MANUAL CREADO: ${backupId} para proyecto: ${project.title}`);

    // Limpiar backups antiguos automáticamente
    await cleanupOldBackups();

    res.json({
      success: true,
      message: `Backup manual creado para ${project.title}`,
      backup: {
        id: backupResult.id,
        timestamp: backupResult.timestamp,
        filesBackedUp: backupResult.files
      }
    });
  } catch (error) {
    next(error);
  }
});

// Endpoint para limpiar backups antiguos manualmente
app.post('/api/admin/backups/cleanup', async (req, res, next) => {
  try {
    console.log('INICIANDO LIMPIEZA MANUAL DE BACKUPS');

    const cleanupResult = await cleanupOldBackups();

    res.json({
      success: true,
      message: cleanupResult.message,
      cleaned: cleanupResult.cleaned
    });
  } catch (error) {
    next(error);
  }
});

// Endpoint health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Servidor de administración funcionando' });
});

// ===== ENDPOINT PÚBLICO PARA CARGAR PROYECTOS =====

// Endpoint público para cargar proyectos (sin autenticación)
app.get('/api/projects', async (req, res, next) => {
  try {
    // Leer el archivo de proyectos
    const fileContent = await fs.readFile(PATHS.projectsFile, 'utf8');

    // Configurar headers para evitar cache en desarrollo
    res.set({
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
      'Content-Type': 'application/javascript'
    });

    // Devolver el contenido del archivo tal como está
    res.send(fileContent);
  } catch (error) {
    next(error);
  }
});

// ===== GESTIÓN DE ERRORES =====

// Todas las respuestas de error son JSON: el panel muestra el campo "error"
// eslint-disable-next-line no-unused-vars -- Express reconoce el middleware por sus 4 argumentos
app.use((error, req, res, next) => {
  if (error instanceof ValidationError) {
    return res.status(400).json({ error: error.message, details: error.details });
  }
  if (error instanceof multer.MulterError) {
    const isTooLarge = error.code === 'LIMIT_FILE_SIZE';
    return res
      .status(isTooLarge ? 413 : 400)
      .json({ error: isTooLarge ? 'El archivo es demasiado grande' : 'Archivo no válido' });
  }
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ error: 'Petición no válida' });
  }

  // El detalle se queda en los logs, no se expone al cliente
  console.error(`ERROR EN ${req.method} ${req.path}:`, error);
  res.status(500).json({ error: 'Error interno del servidor' });
});

const server = app.listen(PORT, () => {
  console.log('\n========================================');
  console.log('SERVIDOR DE ADMINISTRACIÓN INICIADO');
  console.log('========================================');
  console.log(`URL del servidor: http://localhost:${PORT}`);
  console.log(`Panel de admin: http://localhost:5173/Admin1997`);
  console.log(`API endpoint: http://localhost:${PORT}/api/admin/save-projects`);
  console.log('========================================');
  console.log('Para detener el servidor: Ctrl+C');
  console.log('FUNCIONANDO CORRECTAMENTE');
  console.log('========================================\n');
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log('\n========================================');
    console.log('EL SERVIDOR YA ESTA FUNCIONANDO');
    console.log('========================================');
    console.log(`Puerto ${PORT} ya está en uso`);
    console.log(` http://localhost:5173/Admin1997`);
    console.log('========================================');
    console.log('Verificar estado: npm run check-server');
    console.log('Para detener: Ctrl+C en la terminal del servidor');
    console.log('========================================\n');
  } else {
    console.error('ERROR DEL SERVIDOR:', err);
    process.exitCode = 1;
  }
});

// Render envía SIGTERM en cada despliegue: terminar las peticiones en curso
process.on('SIGTERM', () => server.close());

export default app;
