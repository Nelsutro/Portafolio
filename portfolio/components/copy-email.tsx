"use client";

import { useState } from "react";
import { Check, Copy } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" className="copy-email" onClick={copy}>
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      <span>{copied ? "Correo copiado" : "Copiar correo"}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Correo copiado al portapapeles" : ""}
      </span>
    </button>
  );
}
