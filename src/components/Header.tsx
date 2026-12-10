"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Menu, X } from "lucide-react";
import {
  attachClosedByFallback,
  closeTopLayerDialog,
  supportsTopLayerExit,
} from "@/lib/dialog";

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
  const drawerId = useId();
  const drawerRef = useRef<HTMLDialogElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeDrawer = useCallback(() => {
    void closeTopLayerDialog(drawerRef.current);
  }, []);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setMobileOpen(true);
  };

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setMobileOpen(false);
    };

    const handleCancel = (event: Event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        void closeTopLayerDialog(dialog);
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleCancel);
    const cleanupFallback = attachClosedByFallback(dialog, () => {
      void closeTopLayerDialog(dialog);
    });

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches && dialog.open) {
        dialog.close();
      }
    };
    desktopQuery.addEventListener("change", handleViewportChange);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleCancel);
      cleanupFallback();
      desktopQuery.removeEventListener("change", handleViewportChange);
    };
  }, []);

  useEffect(() => {
    if (drawerRef.current?.open) {
      drawerRef.current.close();
    }
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-blue/10 bg-brand-cream/95 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl"
          aria-label="Página inicial do Recanto Cristo Vivo"
        >
          <Image
            src="/brand/logo-horizontal.png"
            alt="Recanto Cristo Vivo"
            width={168}
            height={62}
            loading="eager"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                  isActive
                    ? "border border-brand-blue/30 bg-brand-blue/10 font-bold text-brand-blue"
                    : "border border-transparent font-semibold text-brand-ink/85 hover:bg-brand-blue/5 hover:text-brand-blue"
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
            className="inline-flex min-h-[44px] items-center rounded-full border border-brand-blue/25 bg-white px-4 py-2.5 text-xs font-bold text-brand-blue transition hover:border-brand-blue hover:bg-brand-blue-soft"
          >
            Amigo da Criança
          </Link>
          <Link href="/como-ajudar#pix" className="btn-primary py-2.5 px-5 text-sm">
            <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
            Doe Agora
          </Link>
        </div>

        <button
          type="button"
          onClick={mobileOpen ? closeDrawer : openDrawer}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-brand-blue/20 bg-white text-brand-blue lg:hidden"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          aria-controls={drawerId}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <dialog
        ref={drawerRef}
        id={drawerId}
        className="mobile-nav-dialog bg-white text-brand-ink shadow-warm-lg"
        aria-label="Menu principal"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto p-5">
          <div>
            <div className="flex items-center justify-between border-b border-brand-blue/10 pb-4">
              <span className="font-display text-lg font-extrabold text-brand-blue">
                Menu
              </span>
              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label="Fechar menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-brand-blue/20 bg-white text-brand-blue hover:bg-brand-cream"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-4 flex flex-col gap-1.5" aria-label="Menu móvel">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeDrawer}
                    className={`rounded-xl px-4 py-3 text-base transition-colors ${
                      isActive
                        ? "border-l-4 border-brand-coral-cta bg-brand-blue-soft font-bold text-brand-blue"
                        : "font-semibold text-brand-ink hover:bg-brand-cream"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-brand-blue/10 pt-5">
            <Link
              href="/como-ajudar#amigo-da-crianca"
              onClick={closeDrawer}
              className="btn-outline w-full"
            >
              Seja Amigo da Criança (R$ 30/mês)
            </Link>
            <Link
              href="/como-ajudar#pix"
              onClick={closeDrawer}
              className="btn-primary w-full"
            >
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              Fazer Doação via PIX
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
