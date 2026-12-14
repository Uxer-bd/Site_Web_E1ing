"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site, nav } from "@/config";

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          {site.logoShape === "wide" ? (
            <img className="brand__wide" src="/logo-wide.png" alt={site.name} height={54} />
          ) : (
            <>
              <img src="/logo.png" alt="" width={48} height={48} />
              <span className="brand__name">{site.name}</span>
            </>
          )}
        </Link>
        <button className="menu-btn" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
        <nav className="nav" data-open={open} aria-label="Navigation principale">
          <div className="nav__links">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
          </div>
          <Link href="/contact/" className="btn btn--orange btn--small" onClick={() => setOpen(false)}>Demander un devis</Link>
        </nav>
      </div>
    </header>
  );
}
