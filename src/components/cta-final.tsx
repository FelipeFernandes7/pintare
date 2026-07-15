"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PaintDivider } from "./paint-divider";

export function CTAFinal() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 sm:py-36">
      <PaintDivider fill="#FBF7F3" />
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.06] mix-blend-overlay" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[31.25rem] w-[31.25rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-magenta/20 blur-[140px]" />

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="balance font-display text-4xl font-medium leading-[1.1] text-cream sm:text-5xl"
        >
          Seu ambiente merece um acabamento{" "}
          <span className="italic text-magenta">impecável.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mx-auto mt-6 max-w-xl text-lg text-cream/70"
        >
          Fale agora com a Pintare Acabamentos e receba um orçamento rápido, sem
          compromisso, para o seu projeto residencial ou comercial.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-10"
        >
          <Button variant="primary" size="default">
            Solicitar orçamento agora
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
