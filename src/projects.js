import media from './project-media.json'
import details from './project-details.json'

export const projects = [
  {
    slug: 'balanzas',
    title: 'Posicionamiento de camiones y lectura de placas en balanza',
    category: 'Control de pesaje',
    summary: 'Valida la posición del camión, lee la placa y guarda evidencia de cada pesaje.',
  },
  {
    slug: 'palanquillas',
    title: 'Lectura automática del número de colada en palanquillas',
    category: 'Trazabilidad industrial',
    summary: 'Lee el código de cada palanquilla, cuenta las piezas y avisa si el resultado difiere de lo programado.',
  },
  {
    slug: 'epp',
    title: 'Verificación del uso correcto de EPP por video',
    category: 'Seguridad industrial',
    status: 'Prueba de concepto',
    summary: 'Clasifica el equipo de protección personal como bien colocado, mal colocado o ausente.',
  },
  {
    slug: 'fragmentadora',
    title: 'Detección de personas en planta fragmentadora',
    category: 'Seguridad industrial',
    summary: 'Detecta ingresos a zonas de riesgo y envía evidencia y una señal al PLC en tiempo real.',
  },
  {
    slug: 'comedores',
    title: 'Conteo de personas en comedores',
    category: 'Gestión de aforo',
    summary: 'Publica la ocupación de los comedores en tiempo real a partir del conteo de entradas y salidas.',
  },
  {
    slug: 'gruas-iman',
    title: 'Detección de personas en grúas imán',
    category: 'Seguridad industrial',
    summary: 'Supervisa el entorno de la carga suspendida y activa la parada mediante PLC si hay presencia en zona roja.',
  },
  {
    slug: 'barras-trabadas',
    title: 'Detección temprana de barras trabadas en el tren de desbaste',
    category: 'Laminación en caliente',
    status: 'En desarrollo',
    summary: 'Mide la trayectoria de la barra y plantea dos niveles de respuesta ante desviaciones.',
  },
  {
    slug: 'cruceta',
    title: 'Supervisión de intrusión de personal en cruceta',
    category: 'Seguridad industrial',
    summary: 'Detecta personas en áreas protegidas y transmite señales de advertencia o parada al PLC.',
  },
].map(project => ({ ...project, ...details[project.slug], ...media[project.slug] }))

export const projectBySlug = new Map(projects.map(project => [project.slug, project]))
export const asset = path => import.meta.env.BASE_URL + path
