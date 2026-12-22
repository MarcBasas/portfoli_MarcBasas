// URL del servidor de administración. Para usar uno local, crea .env.local con:
// VITE_ADMIN_SERVER_URL=http://localhost:3001
export const ADMIN_SERVER_URL =
  import.meta.env.VITE_ADMIN_SERVER_URL || 'https://portfolio-admin-server-76sn.onrender.com';
