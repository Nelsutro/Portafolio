export const siteConfig = {
  name: "Nelson Erices Briones",
  shortName: "Nelson Erices",
  title: "Nelson Erices Briones | Desarrollador Full Stack",
  description:
    "Portafolio de Nelson Erices Briones, Ingeniero en Computación e Informática. Proyectos full-stack, software, agentes de IA, automatización y Excel.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://nelsutro.github.io/Portafolio",
  locale: "es_CL",
  email: "nelsonerices28@gmail.com",
  phone: "+56 9 6372 7980",
  location: "Santiago, Chile",
  linkedin:
    "https://www.linkedin.com/in/nelson-erices-briones-ab1a5a312/",
  github: "https://github.com/Nelsutro",
  cv: "/CV_Nelson_Erices_TI_General.pdf",
  updated: "Diciembre 2026",
  availability:
    "Disponible para oportunidades junior en desarrollo de software, full-stack y gestión de plataformas digitales.",
} as const;

export const navigation = [
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#software", label: "Software" },
  { href: "/#excel", label: "Excel" },
  { href: "/#experiencia", label: "Experiencia" },
  { href: "/#contacto", label: "Contacto" },
] as const;
