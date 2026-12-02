export type ProjectCategory = "fullstack" | "software" | "excel";

export type ProjectLink = {
  label: string;
  href: string;
  kind: "repo" | "demo" | "docs";
};

export type Project = {
  slug: string;
  name: string;
  shortName: string;
  category: ProjectCategory;
  kicker: string;
  status: string;
  period: string;
  role: string;
  description: string;
  highlights: string[];
  technologies: string[];
  links: ProjectLink[];
  note?: string;
};

export const profile = {
  name: "Nelson Erices Briones",
  badge: "Portafolio · 2026",
  title: "Desarrollador Full Stack · E-commerce",
  subtitle: "Ingeniero en Computación e Informática",
  summary:
    "Desarrollo productos web de punta a punta: plataformas y tiendas con Next.js, React, Node.js y Laravel, integrando pagos, logística y datos. Me mantengo al día con las nuevas tecnologías y aplico agentes de IA y automatización en mi flujo de trabajo.",
  location: "Santiago, Chile",
  availability:
    "Disponible para oportunidades junior en desarrollo de software, full-stack y gestión de plataformas digitales.",
  updated: "Diciembre 2026",
  contacts: [
    {
      type: "Correo",
      value: "nelsonerices28@gmail.com",
      href: "mailto:nelsonerices28@gmail.com",
    },
    {
      type: "LinkedIn",
      value: "linkedin.com/in/nelson-erices-briones",
      href: "https://www.linkedin.com/in/nelson-erices-briones-ab1a5a312/",
    },
    {
      type: "GitHub",
      value: "github.com/Nelsutro",
      href: "https://github.com/Nelsutro",
    },
    {
      type: "Teléfono",
      value: "+56 9 6372 7980",
      href: "tel:+56963727980",
    },
  ],
  actions: [
    { label: "Ver proyectos", href: "/#proyectos", variant: "primary" as const },
    {
      label: "Descargar CV",
      href: "/CV_Nelson_Erices_TI_General.pdf",
      variant: "ghost" as const,
    },
    { label: "Contacto", href: "/#contacto", variant: "ghost" as const },
  ],
  focus: [
    "Aplicaciones web full-stack",
    "APIs y modelado de datos",
    "E-commerce y pagos",
    "Agentes de IA y automatización",
  ],
  skills: [
    {
      label: "Lenguajes",
      items: [
        "JavaScript",
        "TypeScript",
        "Python",
        "PHP",
        "Java",
        "C / C++",
        "SQL",
        "HTML5",
        "CSS3",
      ],
    },
    {
      label: "Frameworks y web",
      items: [
        "React",
        "Next.js",
        "Angular",
        "Node.js",
        "Express",
        "Laravel",
        "Tailwind CSS",
        "APIs REST",
        "MVC",
      ],
    },
    {
      label: "Datos e integraciones",
      items: [
        "MongoDB",
        "MySQL",
        "MariaDB",
        "PostgreSQL",
        "Supabase",
        "Shopify Storefront API",
        "Shopify Admin API",
        "Transbank",
        "Mercado Pago",
        "Blue Express",
        "Flow.cl",
        "JWT",
        "Zod",
      ],
    },
    {
      label: "IA y automatización",
      items: [
        "Agentes de IA",
        "Prompt engineering",
        "Gemini API",
        "OpenAI API",
        "Automatización de flujos",
        "Ciencia de datos",
      ],
    },
    {
      label: "Excel y automatización",
      items: [
        "Excel avanzado",
        "VBA",
        "openpyxl",
        "PDF / XBRL",
        "Procesamiento de datos",
      ],
    },
    {
      label: "Herramientas",
      items: [
        "Git / GitHub",
        "Docker",
        "Postman",
        "Trello",
        "VS Code",
        "Vercel",
        "Render",
        "cPanel",
        "XAMPP",
        "Shopify",
      ],
    },
  ],
  softSkills: [
    "Trabajo en equipo",
    "Adaptabilidad",
    "Comunicación efectiva",
    "Resolución de problemas",
    "Responsabilidad",
  ],
  interests: [
    "Desarrollo web full-stack",
    "Diseño de APIs",
    "Bases de datos",
    "Agentes de IA",
    "Automatización de procesos",
    "Experiencia de usuario",
    "Desarrollo de software",
  ],
};

export const education = [
  {
    institution: "Universidad Andrés Bello",
    degree: "Ingeniería en Computación e Informática",
    period: "Mar 2022 – Dic 2025",
    details: [
      "Segundo puesto en el ranking de egresados de la generación.",
      "Mención en desarrollo de software, transformación digital y tecnologías disruptivas.",
      "Asignaturas destacadas: Desarrollo Web y Móvil, Minería de Datos, Ciberseguridad, Ingeniería de Software I y II, Infraestructura TI, Paradigmas de Programación y Bases de Datos.",
      "Proyecto de título: PreciFy, plataforma para análisis de tarifas del mercado tecnológico chileno.",
    ],
  },
];

export const certifications = [
  {
    name: "IBM AI Developer",
    issuer: "IBM",
    detail: "Desarrollo de aplicaciones con IA, APIs y asistentes.",
  },
  {
    name: "IBM Data Science Professional Certificate",
    issuer: "IBM",
    detail: "Fundamentos de datos, Python, análisis y modelos.",
  },
];

export const experience = [
  {
    role: "Desarrollador Full Stack & Digital Solutions Engineer",
    company: "Facilyb SpA",
    period: "Dic 2025 – Actualidad",
    details: [
      "Desarrollo y puesta en producción de una plataforma de e-commerce sobre Shopify (Storefront API y Admin API).",
      "Frontend en Next.js desplegado en Vercel y backend en Node.js/Express desplegado en Render.",
      "Integración con medios de pago (Transbank, Mercado Pago), logística (Blue Express), Google Ads y Google Analytics.",
    ],
  },
  {
    role: "Programador Full Stack · Práctica Profesional",
    company: "Informática Arcos",
    period: "Ago 2025 – Nov 2025",
    details: [
      "Desarrollo, pruebas y despliegue de FactuFast (factufast.cl), plataforma de facturación para pymes.",
      "Backend en Laravel PHP, frontend en Angular y base de datos MariaDB en entorno XAMPP.",
      "Despliegue en cPanel y soluciones de software para clientes de salud e industria.",
    ],
  },
  {
    role: "Desarrollador Full Stack · Proyecto de Título",
    company: "PreciFy",
    period: "Ago 2025 – Dic 2025",
    details: [
      "Diseñé e implementé una plataforma web para profesionales TI con React, Node.js y Express.",
      "Integré MongoDB y apliqué el patrón MVC con control de versiones en Git/GitHub.",
      "Coordiné el trabajo con Scrum y tableros en Trello; incorporé Gemini para el cálculo de tarifas.",
    ],
  },
  {
    role: "Encargado de Gestión Web",
    company: "Empresa de Repuestos Automotrices",
    period: "Ene 2024 – Mar 2024",
    details: [
      "Administración y configuración de la tienda online en la plataforma Jumpseller.",
      "Gestión del catálogo, la interfaz (UX) y el inventario digital.",
    ],
  },
];

export const highlights = [
  "Experiencia full-stack con Angular, Laravel, React, Next.js y Node.js.",
  "Integración de pagos (Transbank, Mercado Pago), logística y despliegues en producción.",
  "Automatización de documentos y modelos financieros con Python y Excel.",
  "Agentes de IA y metodologías ágiles aplicados a desarrollo, pruebas y documentación.",
];

export const projects: Project[] = [
  {
    slug: "precify",
    name: "PreciFy · Plataforma para profesionales TI",
    shortName: "PF",
    category: "fullstack",
    kicker: "Proyecto de título",
    status: "MVP",
    period: "2025",
    role: "Desarrollo full-stack",
    description:
      "Plataforma que conecta profesionales TI con oportunidades y incorpora cálculo de tarifas asistido por IA.",
    highlights: [
      "MVP full-stack con React, Node.js/Express y MongoDB.",
      "Modelo de IA Gemini para apoyar el cálculo de tarifas.",
      "Patrón MVC, Git/GitHub y coordinación con Scrum y Trello.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini API",
      "MVC",
      "Scrum",
      "Git",
      "Trello",
    ],
    links: [
      {
        label: "Repositorio",
        href: "https://github.com/Nelsutro/PreciFy-Final",
        kind: "repo",
      },
    ],
    note: "Proyecto de título. Sin demo pública verificada.",
  },
  {
    slug: "factufast",
    name: "FactuFast · Gestión y emisión de facturas",
    shortName: "FF",
    category: "fullstack",
    kicker: "Práctica profesional · Informática Arcos",
    status: "Producción",
    period: "2025",
    role: "Desarrollo full-stack",
    description:
      "Plataforma web para que empresas gestionen y emitan facturas, con procesamiento de pagos en línea.",
    highlights: [
      "Frontend Angular y backend Laravel PHP.",
      "Base de datos MariaDB administrada en entorno XAMPP.",
      "Integración de Flow.cl y despliegue en cPanel.",
    ],
    technologies: [
      "Angular",
      "Laravel",
      "PHP",
      "MariaDB",
      "XAMPP",
      "Flow.cl",
      "cPanel",
    ],
    links: [
      {
        label: "Repositorio",
        href: "https://github.com/Nelsutro/FactuFast",
        kind: "repo",
      },
      {
        label: "Sitio",
        href: "https://factufast.cl",
        kind: "demo",
      },
    ],
    note: "Proyecto de práctica profesional. Enlaces públicos.",
  },
  {
    slug: "facilyb",
    name: "Facilyb · E-commerce B2B",
    shortName: "FB",
    category: "fullstack",
    kicker: "Trabajo actual · E-commerce",
    status: "En producción",
    period: "Dic 2025 — actualidad",
    role: "Desarrollo full-stack / e-commerce",
    description:
      "Tienda online sobre Shopify con frontend propio en Next.js y servicios en Node.js/Express, desplegada en Vercel y Render.",
    highlights: [
      "Desarrollo y puesta en producción de la plataforma sobre Shopify (Storefront y Admin API).",
      "Integración de pagos (Transbank, Mercado Pago) y logística (Blue Express).",
      "Frontend Next.js en Vercel, backend Node.js/Express en Render y medición con Google Ads y Analytics.",
    ],
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "Shopify Storefront API",
      "Shopify Admin API",
      "Transbank",
      "Mercado Pago",
      "Blue Express",
      "Google Analytics",
      "Vercel",
      "Render",
    ],
    links: [
      {
        label: "Sitio",
        href: "https://facilyb.com",
        kind: "demo",
      },
    ],
    note: "Sitio público. No se publican credenciales, datos de clientes ni variables de entorno.",
  },
  {
    slug: "ofertasplay",
    name: "OfertasPlay · Comparador de ofertas",
    shortName: "OP",
    category: "fullstack",
    kicker: "Proyecto personal · Next.js",
    status: "En producción",
    period: "2026",
    role: "Desarrollo full-stack",
    description:
      "Comparador con más de 890 ofertas de PlayStation Store entre EE.UU. y Turquía, con conversión a USD y CLP según tasas de cambio.",
    highlights: [
      "Next.js 16 + React 19 + TypeScript + Tailwind CSS.",
      "Scraping de ofertas y obtención de tasas de cambio.",
      "API route y cron de revalidación en Vercel.",
      "Interfaz responsive con GSAP.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Vercel",
    ],
    links: [
      {
        label: "Sitio",
        href: "https://ofertas-play-nine.vercel.app",
        kind: "demo",
      },
    ],
    note: "Proyecto personal desplegado en Vercel.",
  },
  {
    slug: "kepler-consultores",
    name: "Kepler Consultores · Sitio corporativo",
    shortName: "KC",
    category: "fullstack",
    kicker: "Sitio corporativo · Next.js",
    status: "Producción",
    period: "2026",
    role: "Desarrollo web",
    description:
      "Sitio corporativo para una consultora de soluciones digitales, con foco en rendimiento, SEO y experiencia.",
    highlights: [
      "Next.js 16 + React 19 + TypeScript + Tailwind CSS.",
      "Metadata, sitemap, robots, Open Graph y 404 personalizado.",
      "Privacidad, términos, cookie banner y CTA móvil.",
      "Animación con Framer Motion y componentes reutilizables.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "SEO",
    ],
    links: [
      {
        label: "Sitio",
        href: "https://kepler-consultores.com",
        kind: "demo",
      },
    ],
    note: "Sitio público. Código local en la carpeta del proyecto.",
  },
  {
    slug: "jumpseller",
    name: "Gestión E-commerce Jumpseller",
    shortName: "JS",
    category: "fullstack",
    kicker: "Gestión de plataforma · Repuestos automotrices",
    status: "Experiencia",
    period: "Ene 2024 – Mar 2024",
    role: "Encargado de gestión web",
    description:
      "Configuración y optimización de una tienda online de repuestos automotrices en Jumpseller.",
    highlights: [
      "Catálogos organizados y categorizados.",
      "Mejoras en el flujo de compra y la interfaz (UX).",
      "Documentación de procesos de administración.",
    ],
    technologies: ["Jumpseller", "HTML5", "CSS3", "JavaScript"],
    links: [],
    note: "Gestión sobre plataforma Jumpseller; sin repositorio público.",
  },
  {
    slug: "happbitos",
    name: "Happbitos · App de hábitos",
    shortName: "HB",
    category: "software",
    kicker: "App móvil · Expo",
    status: "Proyecto personal",
    period: "2026",
    role: "Desarrollo móvil",
    description:
      "Aplicación móvil para crear hábitos, registrar avances y recibir recordatorios.",
    highlights: [
      "React Native 0.85 + Expo 56 + Expo Router.",
      "Nativewind, AsyncStorage y notificaciones.",
      "Contextos para hábitos y tema, tipado con TypeScript.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Nativewind",
      "AsyncStorage",
      "Expo Notifications",
    ],
    links: [],
    note: "Proyecto local. No se publica build.",
  },
  {
    slug: "youtube-windowed-fullscreen",
    name: "Windowed-Fullscreen for YouTube",
    shortName: "YT",
    category: "software",
    kicker: "Extensión de navegador · Edge Add-ons",
    status: "Publicada",
    period: "2026",
    role: "Desarrollo de extensión",
    description:
      "Extensión Manifest V3 que activa un modo teatro avanzado en YouTube, publicada en Microsoft Edge Add-ons.",
    highlights: [
      "Service worker y content script.",
      "Permisos acotados a tabs, scripting y YouTube.",
      "CSS inyectado para el modo fullscreen.",
    ],
    technologies: ["JavaScript", "Chrome Extensions", "Manifest V3"],
    links: [
      {
        label: "Edge Add-ons",
        href: "https://microsoftedge.microsoft.com/addons/detail/windowedfullscreen-for-y/kjnknanfoibkomhcokmliecjogmgjmai",
        kind: "demo",
      },
    ],
    note: "Publicada en Microsoft Edge Add-ons.",
  },
  {
    slug: "ia-iv",
    name: "IA-IV · Pipeline de equity research",
    shortName: "IA",
    category: "software",
    kicker: "Python · Datos y modelos financieros",
    status: "Proyecto de software",
    period: "2026",
    role: "Desarrollo Python / datos",
    description:
      "Pipeline para procesar XBRL y PDFs, generar modelos financieros en Excel y validar estructuras contables.",
    highlights: [
      "Extracción XBRL y procesamiento de documentos PDF.",
      "Generación de modelos FMI en Excel con openpyxl.",
      "Esquema PostgreSQL y validadores.",
      "CLI individual y por lote, con tests en pytest.",
    ],
    technologies: [
      "Python",
      "openpyxl",
      "pdfplumber",
      "PyPDF2",
      "PostgreSQL",
      "pytest",
    ],
    links: [],
    note: "Proyecto local. Sin README público verificado.",
  },
  {
    slug: "agent-skills",
    name: "Agent skills · Skills de producción",
    shortName: "AS",
    category: "software",
    kicker: "Herramientas para agentes",
    status: "Open source",
    period: "2026",
    role: "Autor / mantenimiento",
    description:
      "Skills de producción para agentes de código: internacionalización, autorización multi-tenant y formularios.",
    highlights: [
      "Tres skills con SKILL.md, referencias y scripts.",
      "Checks para formularios, locales y RLS.",
      "Publicadas en skills.sh y con tests automatizados.",
    ],
    technologies: [
      "Node.js",
      "skills.sh",
      "web-i18n",
      "saas-authz",
      "web-forms",
    ],
    links: [
      {
        label: "Repositorio",
        href: "https://github.com/Nelsutro/agent-skills",
        kind: "repo",
      },
      {
        label: "skills.sh",
        href: "https://skills.sh/nelsutro/agent-skills",
        kind: "demo",
      },
    ],
    note: "Proyecto open source.",
  },
  {
    slug: "flujo-caja-bingo",
    name: "Flujo de Caja Bingo",
    shortName: "FC",
    category: "excel",
    kicker: "Excel · Finanzas",
    status: "Plantilla",
    period: "2026",
    role: "Diseño y automatización",
    description:
      "Plantilla de flujo de caja para bingo con panel, ingresos, egresos, arqueo, vendedores y premios.",
    highlights: [
      "Tablas, validaciones, formato condicional y gráficos.",
      "Hojas ocultas de listas y datos.",
      "Generación programática con openpyxl.",
      "Versión en blanco y versión con datos de ejemplo.",
    ],
    technologies: ["Excel", "openpyxl", "Python"],
    links: [],
    note: "Plantilla local. No se publica el archivo editable.",
  },
  {
    slug: "registro-aprendizajes",
    name: "Registro de Aprendizajes · Educación parvularia",
    shortName: "RA",
    category: "excel",
    kicker: "Excel + VBA · Educación parvularia",
    status: "Plantillas",
    period: "2026",
    role: "Diseño y automatización",
    description:
      "Set de planillas de registro y seguimiento para distintas materias: aprendizajes, comunicación integral e interpretación del entorno.",
    highlights: [
      "Base DPSocial: 35 alumnos y 12 OA por hoja curricular.",
      "Tablas auto-expandibles, validaciones, semáforo y formato condicional.",
      "Versiones adaptadas para comunicación integral e interpretación del entorno.",
      "Macros VBA opcionales y generación de archivos con openpyxl.",
    ],
    technologies: ["Excel", "VBA", "openpyxl", "Python"],
    links: [],
    note: "Plantillas adaptadas por materia; no se publican los archivos editables.",
  },
];

export const categories = [
  {
    id: "fullstack",
    label: "Full-stack web",
    description:
      "Aplicaciones con frontend, backend, APIs, bases de datos y despliegue.",
  },
  {
    id: "software",
    label: "Software",
    description:
      "Apps móviles, extensiones, herramientas y pipelines de datos.",
  },
  {
    id: "excel",
    label: "Excel y automatización",
    description:
      "Plantillas, macros, generación de archivos y modelos de datos.",
  },
] as const;

export function projectsByCategory(category: ProjectCategory) {
  return projects.filter((project) => project.category === category);
}
