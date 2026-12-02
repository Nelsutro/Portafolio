import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { ArrowUpRight, Github, Linkedin, Mail } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-page">
        <div className="footer-grid">
          <div>
            <p className="eyebrow">Contacto directo</p>
            <p className="footer-lead">
              ¿Tienes un proyecto, una vacante o una idea para conversar?
            </p>
            <a href={`mailto:${siteConfig.email}`} className="footer-mail">
              <Mail className="size-4" />
              {siteConfig.email}
            </a>
          </div>

          <div>
            <p className="eyebrow">Enlaces</p>
            <ul className="footer-links">
              <li>
                <a href={siteConfig.github} target="_blank" rel="noreferrer">
                  <Github className="size-4" />
                  GitHub
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="size-4" />
                  LinkedIn
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <Link href={siteConfig.cv} target="_blank" rel="noreferrer">
                  CV · TI General
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">Legal</p>
            <ul className="footer-links">
              <li>
                <Link href="/privacidad">Privacidad</Link>
              </li>
              <li>
                <Link href="/terminos">Términos</Link>
              </li>
              <li>
                <Link href="/#contacto">Contacto</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Santiago, Chile.
          </p>
          <p>Sin cookies de seguimiento. Actualizado en {siteConfig.updated.toLowerCase()}.</p>
        </div>
      </div>
    </footer>
  );
}
