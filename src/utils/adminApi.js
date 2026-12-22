// Utilidades para las operaciones de administración.
// Los proyectos se cargan a través del contexto desde /api/projects y el contenido
// de projects.js se genera en el servidor (admin/server/content.js).
import { ADMIN_SERVER_URL } from './config';

// Petición autenticada. Un objeto se envía como JSON y un FormData, tal cual.
const request = async (path, { method = 'POST', body, errorMessage }) => {
  const isForm = body instanceof FormData;

  try {
    const response = await fetch(`${ADMIN_SERVER_URL}${path}`, {
      method,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
        ...(body && !isForm && { 'Content-Type': 'application/json' }),
      },
      body: isForm ? body : body && JSON.stringify(body),
    });

    if (!response.ok) {
      // La respuesta puede no ser JSON si el error viene del proxy de Render
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error || errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error(`${errorMessage}:`, error);
    throw error;
  }
};

const uploadFile = (path, field, file, errorMessage) => {
  const body = new FormData();
  body.append(field, file);
  return request(path, { body, errorMessage });
};

// ===== AUTENTICACIÓN =====

// Comprueba si un token sigue siendo válido en el servidor
export const validateToken = async (token) => {
  const response = await fetch(`${ADMIN_SERVER_URL}/api/auth/validate`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` },
  });
  return response.ok;
};

// ===== PROYECTOS Y ARCHIVOS =====

// Guarda la lista de proyectos. Si se indica deletedProject, el servidor crea un
// backup y limpia sus archivos.
export const saveProjectsToFile = (projects, deletedProject) =>
  request('/api/admin/save-projects', {
    body: { projects, deletedProject },
    errorMessage: 'Error al guardar los proyectos',
  });

export const uploadImage = (file) =>
  uploadFile('/api/admin/upload-image', 'image', file, 'Error al subir la imagen');

export const uploadVideo = (file) =>
  uploadFile('/api/admin/upload-video', 'video', file, 'Error al subir el video');

export const uploadDemo = (file) =>
  uploadFile('/api/admin/upload-demo', 'demoFile', file, 'Error al subir el archivo demo');

// ===== BACKUPS =====

export const listBackups = () =>
  request('/api/admin/backups', { method: 'GET', errorMessage: 'Error al cargar los backups' });

export const restoreProjectFromBackup = (backupId) =>
  request(`/api/admin/backups/${encodeURIComponent(backupId)}/restore`, {
    errorMessage: 'Error al restaurar el backup',
  });

export const deleteBackup = (backupId) =>
  request(`/api/admin/backups/${encodeURIComponent(backupId)}`, {
    method: 'DELETE',
    errorMessage: 'Error al eliminar el backup',
  });

export const createManualBackup = (project) =>
  request('/api/admin/backups/create', { body: { project }, errorMessage: 'Error al crear el backup' });

export const cleanupOldBackups = () =>
  request('/api/admin/backups/cleanup', { errorMessage: 'Error al limpiar los backups' });
