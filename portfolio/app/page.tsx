import Link from "next/link";
import { Motion } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { CopyEmail } from "@/components/copy-email";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "@/components/icons";
import {
  categories,
  certifications,
  education,
  experience,
  highlights,
  profile,
  projectsByCategory,
} from "@/lib/data";
import { siteConfig } from "@/lib/site";

const contactIcons = {
  Correo: Mail,
  LinkedIn: Linkedin,
  GitHub: Github,
  Teléfono: Phone,
} as const;

export default function Home() {
  const fullstack = projectsByCategory("fullstack");
  const software = projectsByCategory("software");
  const excel = projectsByCategory("excel");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Desarrollador Full Stack",
    email: `mailto:${siteConfig.email}`,
    url: siteConfig.url,
    sameAs: [siteConfig.github, siteConfig.linkedin],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Santiago",
      addressCountry: "CL",
    },
    worksFor: { "@type": "Organization", name: "Facilyb SpA" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universidad Andrés Bello",
    },
    knowsAbout: [
      "React",
      "Next.js",
      "Node.js",
      "Laravel",
      "Shopify",
      "Python",
      "Excel",
      "Agentes de IA",
      "Automatización",
    ],
  };

  return (
    <Motion>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="hero-section">
        <div className="container-page hero-grid">
          <div className="hero-copy">
            <p className="hero-badge" data-hero>
              {profile.badge} · Disponible
            </p>
            <h1 className="hero-title" data-hero>
              {profile.name}
            </h1>
            <p className="hero-role" data-hero>
              {profile.title}
            </p>
            <p className="hero-subtitle" data-hero>
              {profile.subtitle}
            </p>
            <p className="hero-summary" data-hero>
              {profile.summary}
            </p>
            <p className="hero-location" data-hero>
              <MapPin className="size-4" />
              {profile.location}
            </p>

            <div className="hero-actions" data-hero>
              <Link href="#proyectos" className="button button--primary">
                Ver proyectos
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={siteConfig.cv}
                className="button button--ghost"
                target="_blank"
                rel="noreferrer"
              >
                <Download className="size-4" />
                Descargar CV
              </a>
            </div>

            <div className="contact-grid" data-hero>
              {profile.contacts.map((contact) => {
                const Icon = contactIcons[contact.type as keyof typeof contactIcons];
                const external = contact.href.startsWith("http");
                return (
                  <a
                    key={contact.type}
                    href={contact.href}
                    className="contact-card"
                    title={contact.value}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                  >
                    <span className="contact-card__label">
                      <Icon className="mr-1 inline size-3" />
                      {contact.type}
                    </span>
                    <span className="contact-card__value">{contact.value}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <aside className="hero-panel" aria-label="Ficha rápida" data-hero>
            <div className="panel-topline">
              <p className="eyebrow">Ficha rápida</p>
              <span className="panel-status">Disponible</span>
            </div>

            <div className="panel-identity">
              <div className="monogram" aria-hidden="true">
                NE
              </div>
              <div>
                <h2>Nelson Erices</h2>
                <p>Ingeniero en Computación e Informática · Santiago, Chile</p>
              </div>
            </div>

            <dl className="panel-list">
              <div className="panel-row">
                <dt>Enfoque</dt>
                <dd>Full-stack web</dd>
              </div>
              <div className="panel-row">
                <dt>Stack principal</dt>
                <dd>React · Next.js · Node</dd>
              </div>
              <div className="panel-row">
                <dt>IA y automatización</dt>
                <dd>Agentes · Python · Excel</dd>
              </div>
              <div className="panel-row">
                <dt>Actualizado</dt>
                <dd>{siteConfig.updated}</dd>
              </div>
            </dl>

            <div className="panel-focus">
              <p className="eyebrow">Líneas de trabajo</p>
              <ul>
                {profile.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section id="perfil" className="section section--tight">
        <div className="container-page">
          <SectionHeading
            eyebrow="Perfil"
            title="Código claro, soluciones completas"
            description="Me interesa construir productos que funcionen de punta a punta: interfaz, API, datos, despliegue, mantenimiento y automatización."
          />

          <div className="profile-layout">
            <p className="profile-quote" data-reveal>
              “{profile.availability}”
            </p>

            <div className="profile-note" data-reveal>
              <p className="eyebrow">Cómo trabajo</p>
              <p>
                Me mantengo al día con las nuevas tecnologías y uso agentes de
                IA en mi flujo de trabajo para explorar alternativas, revisar
                código y documentar. Me interesa la automatización aplicada con
                criterio profesional: pruebas, revisión humana y foco en
                eliminar el trabajo manual repetitivo.
              </p>
            </div>

            <div className="skills-grid">
              {profile.skills.map((group) => (
                <div key={group.label} className="skill-block" data-reveal>
                  <h3>{group.label}</h3>
                  <ul className="tag-list">
                    {group.items.map((item) => (
                      <li key={item} className="tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="skill-block" data-reveal>
                <h3>Habilidades blandas</h3>
                <ul className="tag-list">
                  {profile.softSkills.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="skill-block" data-reveal>
                <h3>Intereses</h3>
                <ul className="tag-list">
                  {profile.interests.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="proyectos" className="section section--surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="01 — Full-stack web"
            title="Proyectos con frontend, backend y despliegue"
            description="Casos donde construí la interfaz, la API, el modelo de datos o la integración con servicios externos."
          />

          <div className="category-stack">
            <div>
              <div className="category-heading" data-reveal>
                <h3>{categories[0].label}</h3>
                <p>{fullstack.length} proyectos</p>
              </div>
              <div className="project-grid" style={{ marginTop: "1rem" }}>
                {fullstack.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="software" className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="02 — Software"
            title="Apps, extensiones y pipelines"
            description="Proyectos que van más allá del navegador: móvil, herramientas de navegador, datos y automatización."
          />

          <div className="category-stack">
            <div>
              <div className="category-heading" data-reveal>
                <h3>{categories[1].label}</h3>
                <p>{software.length} proyectos</p>
              </div>
              <div className="project-grid" style={{ marginTop: "1rem" }}>
                {software.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="excel" className="section section--surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="03 — Excel y automatización"
            title="Plantillas que resuelven trabajo real"
            description="Excel avanzado, VBA y generación de archivos con Python para reemplazar planillas manuales y errores repetidos."
          />

          <div className="category-stack">
            <div>
              <div className="category-heading" data-reveal>
                <h3>{categories[2].label}</h3>
                <p>{excel.length} plantillas</p>
              </div>
              <div className="project-grid" style={{ marginTop: "1rem" }}>
                {excel.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experiencia" className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="04 — Trayectoria"
            title="Experiencia y formación"
            description="Práctica profesional, proyecto de título y trabajo actual, con foco en full-stack y plataformas digitales."
          />

          <div className="resume-grid">
            <div className="resume-column" data-reveal>
              <h3>Educación</h3>
              <ul className="timeline">
                {education.map((item) => (
                  <li key={item.degree} className="timeline-item">
                    <div className="timeline-top">
                      <h4>{item.degree}</h4>
                      <span className="timeline-period">{item.period}</span>
                    </div>
                    <p className="timeline-company">{item.institution}</p>
                    <ul>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>

              <h3 className="resume-subheading">Certificaciones</h3>
              <ul className="cert-list">
                {certifications.map((cert) => (
                  <li key={cert.name} className="cert-item">
                    <h4>{cert.name}</h4>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <p className="cert-detail">{cert.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="resume-column" data-reveal>
              <h3>Experiencia</h3>
              <ul className="timeline">
                {experience.map((item) => (
                  <li key={`${item.company}-${item.role}`} className="timeline-item">
                    <div className="timeline-top">
                      <h4>{item.role}</h4>
                      <span className="timeline-period">{item.period}</span>
                    </div>
                    <p className="timeline-company">{item.company}</p>
                    <ul>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="highlight-list">
            {highlights.map((highlight) => (
              <li key={highlight} data-reveal>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contacto" className="section">
        <div className="container-page">
          <div className="contact-panel" data-reveal>
            <div>
              <p className="eyebrow">05 — Contacto</p>
              <h2>Hablemos de tu próximo proyecto.</h2>
              <p>
                Estoy disponible para oportunidades junior en desarrollo de
                software, full-stack y gestión de plataformas digitales. También
                puedo ayudarte con una landing, una API o una automatización
                concreta.
              </p>
              <div className="contact-actions">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="button button--primary"
                >
                  <Mail className="size-4" />
                  Escribirme
                </a>
                <a
                  href={siteConfig.cv}
                  className="button button--ghost"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download className="size-4" />
                  CV · TI General
                </a>
              </div>
              <CopyEmail />
            </div>

            <div className="contact-meta">
              <a href={`mailto:${siteConfig.email}`}>
                <Mail className="size-4" />
                {siteConfig.email}
              </a>
              <a href={`tel:+56963727980`}>
                <Phone className="size-4" />
                {siteConfig.phone}
              </a>
              <span>
                <MapPin className="size-4" />
                {siteConfig.location}
              </span>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="size-4" />
                LinkedIn
                <ArrowUpRight className="size-3.5" />
              </a>
              <a href={siteConfig.github} target="_blank" rel="noreferrer">
                <Github className="size-4" />
                GitHub
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Motion>
  );
}
