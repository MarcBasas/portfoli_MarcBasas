// Convierte en datos el projects.js que sirve el servidor de administración SIN
// ejecutarlo: evaluarlo daría a quien controle el servidor acceso a la web de cada visitante.

// Un texto, una ruta (BASE + "texto") o un identificador (clave, booleano o demo)
const TOKENS = /(BASE \+ )?("(?:[^"\\]|\\.)*")|([A-Za-z_$][\w$]*)(\s*:)?/g;

/**
 * @param {string} source - Contenido de projects.js
 * @param {Object} demos - Demos disponibles por nombre de export
 * @param {string} base - Prefijo de las rutas locales (BASE en projects.js)
 * @returns {{ web: Array, games: Array }}
 */
export const parseProjects = (source, demos, base) => {
  const literal = source.match(/export const projects = ({[\s\S]*?});/)?.[1];
  if (!literal) {
    throw new Error('No se pudo extraer los datos de proyectos del servidor');
  }

  const json = literal.replace(TOKENS, (token, isPath, text, name, isKey) => {
    if (text) return isPath ? JSON.stringify(base + JSON.parse(text)) : text;
    if (isKey) return `"${name}":`;
    if (name === 'true' || name === 'false') return name;
    // Un demo subido después del último build aún no está disponible: se conserva su
    // nombre para que el panel no pierda la referencia al volver a guardar
    const isBuilt = Object.prototype.hasOwnProperty.call(demos, name);
    return JSON.stringify(isBuilt ? demos[name] : name);
  });

  return JSON.parse(json);
};
