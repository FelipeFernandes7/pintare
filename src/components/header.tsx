"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, PaintBucket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#galeria", label: "Galeria" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];

const easeOut = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: easeOut }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <motion.div
        animate={{
          boxShadow: scrolled
            ? "0 8px 30px -12px rgba(24,10,15,0.25)"
            : "0 0px 0px -12px rgba(24,10,15,0)",
        }}
        transition={{ duration: 0.4, ease: easeOut }}
        className={`border-b transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled
            ? "border-ink/10 bg-cream/80 backdrop-blur-xl dark:border-cream/10 dark:bg-ink/75"
            : "border-transparent bg-cream/30 backdrop-blur-md dark:bg-ink/25"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:h-20 lg:px-10">
          <a
            href="#"
            className="group flex items-center gap-2.5 outline-none"
            aria-label="Pintare Acabamentos — início"
          >
            <motion.span
              whileHover={{ rotate: -8, scale: 1.06 }}
              transition={{ duration: 0.3, ease: easeOut }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-maroon-dark text-cream shadow-sm"
            >
              <PaintBucket className="h-4 w-4 text-magenta-light" />
            </motion.span>
            <span className="font-display text-xl font-semibold leading-none text-ink dark:text-cream">
              Pintare
              <span className="ml-1 hidden font-body text-[0.65rem] font-medium uppercase tracking-[0.18em] text-ink/40 dark:text-cream/40 sm:inline">
                Acabamentos
              </span>
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-9 md:flex"
          >
            {links.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href="#contato">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button variant="primary" size="sm">
                  Solicitar orçamento
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </motion.div>
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}
