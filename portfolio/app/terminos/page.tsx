import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos de uso",
  description:
    "Términos de uso del portafolio de Nelson Erices Briones: contenido, enlaces externos y propiedad intelectual.",
  alternates: {
    canonical: "/terminos",
  },
};

export default function TermsPage() {
  return (
    <div className="container-page legal-page">
      <header className="legal-header">
        <p className="eyebrow">Legal</p>
        <h1>Términos de uso</h1>
        <p>
          Última actualización: {siteConfig.updated}. Al navegar este sitio
          aceptas estos términos.
        </p>
      </header>

      <div className="legal-content">
        <h2>Contenido informativo</h2>
        <p>
          Este portafolio presenta proyectos, experiencia y capacidades
          profesionales. La información se ofrece con fines informativos y
          puede cambiar sin aviso.
        </p>

        <h2>Proyectos y resultados</h2>
        <p>
          Algunos proyectos son académicos, personales o profesionales. No se
          garantiza que una solución descrita aquí encaje sin adaptación en otro
          contexto. Cualquier implementación requiere evaluación técnica y
          acuerdos específicos.
        </p>

        <h2>Enlaces externos</h2>
        <p>
          Los enlaces a GitHub, LinkedIn, sitios de proyectos o demos llevan a
          servicios de terceros. No controlo su disponibilidad, contenido ni
          políticas. Su uso es responsabilidad de quien los visita.
        </p>

        <h2>Propiedad intelectual</h2>
        <p>
          El diseño, los textos y los recursos propios de este portafolio
          pertenecen a {siteConfig.name}, salvo marcas, librerías o contenidos
          de terceros. No se autoriza su reproducción masiva sin permiso.
        </p>

        <h2>Contacto</h2>
        <p>
          Para consultas sobre el contenido o permisos, escribe a{" "}
          <a className="text-link" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          .
        </p>
      </div>

      <Link href="/" className="legal-back">
        Volver al inicio
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
