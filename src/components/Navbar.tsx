"use client";

import Link from "next/link";
import { NAV, whatsappUrl } from "@/lib/site";
import { Mascot } from "./Mascot";
import { MoonIcon, SunIcon, WhatsAppIcon } from "./Icons";
import { useTheme } from "./ThemeProvider";

export function Navbar() {
  const { theme, toggle } = useTheme();

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="brand" aria-label="Mwebchat — voltar ao topo">
          <span className="brand-mark"><Mascot size={28} priority /></span>
          <span className="brand-name">m<span className="mw-accent">web</span>chat</span>
        </Link>

        <nav className="nav-links" aria-label="Navegação principal">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>

        <div className="nav-cta">
          <button className="theme-toggle" onClick={toggle} aria-label="Alternar tema">
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
          <a className="btn btn-primary" href={whatsappUrl("Olá! Vim pelo site da Mwebchat.")} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> Falar no WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
