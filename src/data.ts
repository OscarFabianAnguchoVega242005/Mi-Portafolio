// Única fuente de verdad del portafolio. Edita aquí y el sitio se actualiza.
// Todo sale de los repos PÚBLICOS y sitios reales (revisado en diciembre de 2026).
// Regla: nunca mostrar ni contar repositorios privados.

const GH = 'https://github.com/OscarFabianAnguchoVega242005';

export const profile = {
  name: 'Oscar Angucho',
  fullName: 'Oscar Fabián Angucho Vega',
  role: 'Full-Stack Developer',
  focus: 'Ciberseguridad',
  headline: 'Construyo software y después intento romperlo, para que nadie más pueda.',
  intro:
    'Desarrollo sitios web, apps móviles y sistemas IoT para emprendedores y microempresas, con la seguridad como parte del diseño y no como un parche al final.',
  location: 'Villavicencio, Colombia',
  studies: 'Ingeniería Informática · 7.° semestre (AUNAR)',
  company: 'Dev Pro Solutions',
  email: 'oscarfabianangucho@gmail.com',
  phone: '+57 313 300 3370',
  whatsapp: '573133003370',
  github: GH,
  cv: '/Oscar_Angucho_HV.pdf',
  available: true,
};

export const about = [
  'Soy estudiante de Ingeniería Informática en AUNAR (Villavicencio). Trabajo en todo el ciclo: interfaz, API, base de datos, despliegue y, cada vez más, la parte que menos se ve: proteger lo que construyo.',
  'Fundé Dev Pro Solutions, un emprendimiento 100 % virtual donde diseño, desarrollo y publico páginas web, apps Android y sistemas a la medida para clientes reales.',
  'Aprendo de forma autónoma y uso IA (Claude, Gemini) para acelerar el desarrollo, pero reviso y entiendo cada línea que sale a producción.',
];

export const principles = [
  'Seguridad desde el inicio: cabeceras, validación y secretos fuera del código',
  'Soluciones simples antes que complejas',
  'Código limpio, comentado y fácil de mantener',
  'Sitios rápidos: poco JavaScript y nada que no se use',
];

export const stats = [
  { value: '17', label: 'repositorios públicos' },
  { value: '5', label: 'apps Android para descargar' },
  { value: '4', label: 'proyectos en línea' },
  { value: '0', label: 'secretos en los repos' },
];

export type Category = 'web' | 'movil' | 'iot' | 'ia' | 'seguridad';

export const categories: { id: Category | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'web', label: 'Web' },
  { id: 'movil', label: 'Móvil' },
  { id: 'iot', label: 'IoT' },
  { id: 'ia', label: 'IA' },
  { id: 'seguridad', label: 'Seguridad' },
];

export interface Project {
  name: string;
  kicker: string;
  description: string;
  tags: string[];
  category: Category;
  demo?: { label: string; url: string };
  repo: string; // siempre un repo público
  status?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: 'Atlas',
    kicker: 'Agente de IA',
    description:
      'Agente conversacional con dictado por voz, archivos adjuntos, conversaciones compartibles y conectores con Google, Gmail y GitHub mediante OAuth.',
    tags: ['React', 'TypeScript', 'Supabase', 'OAuth'],
    category: 'ia',
    demo: { label: 'Probar', url: 'https://atlas-agente.vercel.app' },
    repo: `${GH}/Agente-AI-Frontend`,
  },
  {
    name: 'SmartTank',
    kicker: 'IoT · Proyecto de grado',
    description:
      'Sistema IoT para conocer en tiempo real el nivel de agua de los tanques del hogar: ESP32, sensor ultrasónico y app Android. Este repo es su página de descarga.',
    tags: ['ESP32', 'Flutter', 'HTML', 'Vercel'],
    category: 'iot',
    demo: { label: 'Descargar app', url: 'https://smarttank-descarga.vercel.app' },
    repo: `${GH}/SMARTTANK-Descarga`,
  },
  {
    name: 'Nexo AI',
    kicker: 'App móvil',
    description:
      'Agenda para Android con calendario, notas y recordatorios que suenan aunque la app esté cerrada, sincronizados entre dispositivos. Este repo es su página de descarga.',
    tags: ['Flutter', 'Android', 'Cloudflare Pages'],
    category: 'movil',
    demo: { label: 'Descargar APK', url: `${GH}/Nexo-AI-apks/releases/latest` },
    repo: `${GH}/Nexo-AI-apks`,
  },
  {
    name: 'Almacén Don Diego',
    kicker: 'Cliente real · Tienda web',
    description:
      'Tienda en línea de un almacén de hogar: catálogo, carrito y aviso automático de cada venta por Telegram.',
    tags: ['JavaScript', 'Supabase', 'Vercel'],
    category: 'web',
    demo: { label: 'Ver tienda', url: 'https://almacendondiego.vercel.app' },
    repo: `${GH}/Tienda_Digital_Almacen_DD`,
  },
  {
    name: 'Visor de credenciales de red',
    kicker: 'Herramienta de seguridad',
    description:
      'Herramienta local en Flask que lista las redes Wi-Fi guardadas en Windows y muestra su contraseña. Diseñada para no exponerse nunca a la red.',
    tags: ['Python', 'Flask', 'Windows'],
    category: 'seguridad',
    repo: `${GH}/Visor_credenciales_de_Red`,
  },
  {
    name: 'Oil Industry Control',
    kicker: 'Panel industrial',
    description:
      'Panel de monitoreo y control industrial con una API en Express protegida con Helmet y validación de datos con Zod.',
    tags: ['React', 'TypeScript', 'Express', 'Zod'],
    category: 'web',
    repo: `${GH}/Oil-Industry-Control-System`,
  },
  {
    name: 'Apps Android',
    kicker: 'Lector QR Pro · Gestor Dinero · Rápido Cobro',
    description:
      'Utilidades en Flutter publicadas como APK, con cada versión disponible en GitHub Releases.',
    tags: ['Flutter', 'Android', 'APK'],
    category: 'movil',
    demo: { label: 'Descargar', url: `${GH}/mis-aplicaciones-apk/releases` },
    repo: `${GH}/mis-aplicaciones-apk`,
  },
  {
    name: 'La Victoria · Perfumería',
    kicker: 'Tienda web',
    description:
      'Tienda con carrito, pedidos por WhatsApp, registro de pedidos en base de datos y panel de administración.',
    tags: ['JavaScript', 'Supabase', 'Cloudflare'],
    category: 'web',
    repo: `${GH}/Tienda-Lociones`,
  },
  {
    name: 'Dev Pro Solutions',
    kicker: 'Mi emprendimiento',
    description:
      'Páginas web, apps Android y sistemas a la medida para emprendedores y microempresas.',
    tags: ['JavaScript', 'Cloudflare Pages'],
    category: 'web',
    demo: { label: 'Visitar', url: 'https://devpro-solutions.pages.dev' },
    repo: `${GH}/DevPro-Solutions`,
  },
];

export const skillGroups = [
  { area: 'Seguridad', level: 85, items: ['Helmet', 'CSP', 'CORS', 'JWT', 'Rate limiting', 'Zod', 'Gestión de secretos'] },
  { area: 'Frontend', level: 85, items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML / CSS'] },
  { area: 'Móvil', level: 80, items: ['Flutter', 'Dart', 'Kotlin', 'Firebase'] },
  { area: 'Backend', level: 75, items: ['Node.js', 'Express', 'Python · Flask', 'APIs REST'] },
  { area: 'Bases de datos', level: 75, items: ['PostgreSQL', 'Supabase · RLS', 'MySQL', 'Firestore'] },
  { area: 'IA / Agentes', level: 70, items: ['Gemini', 'MCP', 'Agentes con herramientas', 'Voz'] },
  { area: 'Cloud / DevOps', level: 70, items: ['Cloudflare Pages · Workers', 'Vercel', 'Render', 'VPS Linux', 'GitHub Actions'] },
  { area: 'IoT', level: 55, items: ['ESP32', 'C/C++', 'PlatformIO', 'Sensores'] },
];

// % del código en los repos PÚBLICOS (API de GitHub, 12/2026), sin el código que Flutter
// genera solo (C/C++/Swift de windows/linux/ios) ni el repo del perfil.
export const languages = [
  { name: 'HTML', pct: 36.1 },
  { name: 'TypeScript', pct: 29.4 },
  { name: 'JavaScript', pct: 16.6 },
  { name: 'CSS', pct: 10.5 },
  { name: 'Dart', pct: 7.1 },
  { name: 'Python', pct: 0.3 },
];

export const security = [
  { title: 'Cabeceras de seguridad', text: 'CSP, HSTS, X-Frame-Options y Referrer-Policy en cada despliegue. Este sitio incluido.' },
  { title: 'APIs endurecidas', text: 'Helmet, CORS cerrado al dominio propio y límite de intentos contra fuerza bruta.' },
  { title: 'Validación estricta', text: 'Todo lo que entra se valida con esquemas (Zod) antes de tocar la base de datos.' },
  { title: 'Datos aislados', text: 'Row Level Security en Supabase y reglas en Firestore: cada usuario ve solo lo suyo.' },
  { title: 'Cero secretos en Git', text: 'Llaves en variables del proveedor, .env fuera del repo y tokens de solo lectura.' },
  { title: 'Hacking ético', text: 'Pruebo mis propios sistemas antes que nadie, y los ajenos solo con autorización.' },
];

export const nav = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'seguridad', label: 'Seguridad' },
  { id: 'contacto', label: 'Contacto' },
];
