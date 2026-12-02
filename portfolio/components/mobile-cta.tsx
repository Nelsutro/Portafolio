import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Download, Mail } from "@/components/icons";

export function MobileCta() {
  return (
    <nav className="mobile-cta md:hidden" aria-label="Acciones rápidas">
      <Link
        href={siteConfig.cv}
        className="button button--small button--ghost"
        target="_blank"
        rel="noreferrer"
      >
        <Download className="size-4" />
        CV
      </Link>
      <Link href="/#contacto" className="button button--small button--primary">
        <Mail className="size-4" />
        Contacto
      </Link>
    </nav>
  );
}
