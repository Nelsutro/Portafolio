"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { navigation, siteConfig } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="brand" aria-label="Ir al inicio">
          <span className="brand-mark" aria-hidden="true">
            NE
          </span>
          <span className="brand-copy">
            <span className="brand-name">{siteConfig.shortName}</span>
            <span className="brand-role">Full-stack</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href={siteConfig.cv}
            className="button button--small button--primary hidden sm:inline-flex"
            target="_blank"
            rel="noreferrer"
          >
            CV
          </Link>
          <button
            type="button"
            className="icon-button md:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav md:hidden"
          aria-label="Navegación móvil"
        >
          <div className="container-page flex flex-col py-4">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={siteConfig.cv}
              className="mobile-nav-link text-accent"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              Descargar CV
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
