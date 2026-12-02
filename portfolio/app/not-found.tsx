import Link from "next/link";
import { ArrowRight, Mail } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="container-page not-found">
      <div>
        <p className="not-found__code">Error 404</p>
        <h1>Esta página no existe.</h1>
        <p>
          Puede que el enlace haya cambiado o que la página todavía no esté
          publicada. Te dejo dos caminos rápidos.
        </p>
        <div className="not-found__actions">
          <Link href="/" className="button button--primary">
            Volver al inicio
            <ArrowRight className="size-4" />
          </Link>
          <a href={`mailto:${siteConfig.email}`} className="button button--ghost">
            <Mail className="size-4" />
            Escribirme
          </a>
        </div>
      </div>
    </div>
  );
}
