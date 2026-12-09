"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteConfig";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    "Olá! Vim pelo site do Recanto Cristo Vivo e gostaria de conversar com a equipe."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Recanto Cristo Vivo pelo WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-warm-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1FB858] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">Fale no WhatsApp</span>
    </a>
  );
}
