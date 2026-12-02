import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de privacidad del portafolio de Nelson Erices Briones: datos de contacto, cookies y tratamiento de información.",
  alternates: {
    canonical: "/privacidad",
  },
};

export default function PrivacyPage() {
  return (
    <div className="container-page legal-page">
      <header className="legal-header">
        <p className="eyebrow">Legal</p>
        <h1>Política de privacidad</h1>
        <p>
          Última actualización: {siteConfig.updated}. Esta política aplica al
          portafolio personal de {siteConfig.name}.
        </p>
      </header>

      <div className="legal-content">
        <h2>Qué datos se recogen</h2>
        <p>
          Este sitio no incluye formularios de registro, analítica ni cookies de
          seguimiento. No se crean perfiles de visitantes ni se comparten datos
          con redes publicitarias.
        </p>
        <p>
          Si me escribes por correo, teléfono o LinkedIn, recibiré los datos que
          decidas incluir en tu mensaje: nombre, correo, empresa y el contenido
          de la conversación.
        </p>

        <h2>Para qué se usan</h2>
        <ul>
          <li>Responder consultas sobre proyectos, vacantes o colaboraciones.</li>
          <li>Coordinar reuniones o procesos de selección.</li>
          <li>Mantener el contexto de una conversación profesional.</li>
        </ul>

        <h2>Cookies</h2>
        <p>
          No se usan cookies de seguimiento ni cookies publicitarias. El sitio
          puede guardar una preferencia local de tema claro/oscuro en tu
          navegador. Esa preferencia no se envía a un servidor.
        </p>

        <h2>Servicios externos</h2>
        <p>
          El sitio enlaza a GitHub, LinkedIn y sitios de proyectos. Al abrir esos
          enlaces, se aplican sus propias políticas de privacidad. El
          alojamiento puede registrar logs técnicos básicos, como dirección IP y
          fecha de acceso, para seguridad y disponibilidad.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Puedes solicitar el acceso, corrección o eliminación de los datos que
          me hayas enviado escribiendo a{" "}
          <a className="text-link" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          .
        </p>

        <h2>Contacto</h2>
        <p>
          Responsable: {siteConfig.name}. Ubicación: {siteConfig.location}.
          Correo: {siteConfig.email}.
        </p>
      </div>

      <Link href="/" className="legal-back">
        Volver al inicio
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
