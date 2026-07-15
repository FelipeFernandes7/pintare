"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PaintBucket } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#" className="flex items-center gap-2">
          <PaintBucket className="h-5 w-5 text-magenta" />
          <span className="font-display text-lg font-semibold text-cream">
            Pintare
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-cream/70 md:flex">
          <a href="#servicos" className="transition-colors hover:text-cream">
            Serviços
          </a>
          <a href="#galeria" className="transition-colors hover:text-cream">
            Galeria
          </a>
          <a href="#contato" className="transition-colors hover:text-cream">
            Contato
          </a>
        </nav>

        <a href="#contato">
          <Button variant="primary" size="sm">
            Orçamento
          </Button>
        </a>
      </div>
    </motion.header>
  );
}
