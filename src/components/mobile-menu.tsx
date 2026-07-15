"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, PaintBucket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaInstagram } from "react-icons/fa6";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#galeria", label: "Galeria" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];

const easeOut = [0.16, 1, 0.3, 1] as const;

const panelVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.3, staggerChildren: 0.06, delayChildren: 0.12 },
  },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
  exit: { opacity: 0, y: 10, transition: { duration: 0.15 } },
};

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        className="relative z-[60] flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[5px] rounded-full border border-ink/10 bg-ink/5 transition-colors duration-300 dark:border-cream/15 dark:bg-cream/5"
      >
        <motion.span
          animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: easeOut }}
          className="h-[1.5px] w-5 rounded-full bg-ink dark:bg-cream"
        />
        <motion.span
          animate={open ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="h-[1.5px] w-5 rounded-full bg-ink dark:bg-cream"
        />
        <motion.span
          animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: easeOut }}
          className="h-[1.5px] w-5 rounded-full bg-ink dark:bg-cream"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            variants={panelVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 z-50 flex flex-col bg-cream/90 backdrop-blur-2xl dark:bg-ink/90"
          >
            <div className="flex items-center justify-between px-6 pt-6">
              <span className="flex items-center gap-2">
                <PaintBucket className="h-5 w-5 text-magenta" />
                <span className="font-display text-lg font-semibold text-ink dark:text-cream">
                  Pintare
                </span>
              </span>

              <span className="h-11 w-11" aria-hidden="true" />
            </div>

            <nav className="flex flex-1 flex-col justify-center bg-cream gap-2 px-8">
              {links.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  variants={itemVariants}
                  onClick={() => onOpenChange(false)}
                  className="group flex items-center justify-between border-b border-ink/10 py-5 dark:border-cream/10"
                >
                  <span className="font-display text-3xl font-medium text-ink transition-colors duration-200 group-hover:text-magenta dark:text-cream">
                    {link.label}
                  </span>
                  <ArrowRight className="h-5 w-5 -translate-x-1 text-ink/30 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 dark:text-cream/40" />
                </motion.a>
              ))}
            </nav>
            <motion.div className="pt-3 flex flex-col gap-5 px-8 pb-10 bg-cream">
              <a href="#contato" onClick={() => onOpenChange(false)}>
                <Button variant="primary" size="default" className="w-full">
                  Solicitar orçamento
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a
                href="https://instagram.com/pintareacabamentos"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm text-ink/50 dark:text-cream/50"
              >
                <FaInstagram className="h-4 w-4" />
                @pintareacabamentos
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
