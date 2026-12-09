"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Menu, X } from "lucide-react";

const navItems = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Quem Somos" },
  { href: "/projetos", label: "Projetos" },
  { href: "/como-ajudar", label: "Como Ajudar" },
  { href: "/noticias", label: "Notícias" },
  { href: "/transparencia", label: "Transparência" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-blue/10 bg-brand-cream/95 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none"
          aria-label="Página inicial do Recanto Cristo Vivo"
        >
          <Image
            src="/brand/logo-horizontal.png"
            alt="Recanto Cristo Vivo"
            width={168}
            height={62}
            priority
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-brand-blue/10 text-brand-blue font-bold"
                    : "text-brand-ink/80 hover:bg-brand-blue/5 hover:text-brand-blue"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/como-ajudar#amigo-da-crianca"
            className="rounded-full border border-brand-blue/20 bg-white px-4 py-2.5 text-xs font-bold text-brand-blue transition hover:border-brand-blue hover:bg-brand-blue-soft"
          >
            Amigo da Criança
          </Link>
          <Link href="/como-ajudar#pix" className="btn-primary py-2.5 px-5 text-sm">
            <Heart className="h-4 w-4 fill-current" />
            Doe Agora
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-blue/15 bg-white text-brand-blue lg:hidden"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-brand-blue/10 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-semibold ${
                    isActive
                      ? "bg-brand-blue-soft text-brand-blue font-bold"
                      : "text-brand-ink hover:bg-brand-cream"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-brand-blue/10 pt-4">
            <Link
              href="/como-ajudar#amigo-da-crianca"
              onClick={() => setMobileOpen(false)}
              className="btn-outline w-full"
            >
              Seja Amigo da Criança (R$ 30/mês)
            </Link>
            <Link
              href="/como-ajudar#pix"
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full"
            >
              <Heart className="h-4 w-4 fill-current" />
              Fazer Doação via PIX
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
