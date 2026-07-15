"use client";

import { motion } from "framer-motion";
import { ArrowRight, PaintBucket, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PaintDivider } from "./paint-divider";

const easeOut = [0.16, 1, 0.3, 1] as const;

function HeroArt() {
  return (
    <div className="relative aspect-4/5 w-full max-w-md mx-auto lg:mx-0">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute -inset-10 rounded-full bg-magenta/20 blur-[90px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
        className="relative h-full w-full rounded-[2rem] border border-cream/10 bg-linear-to-b from-maroon-dark to-ink p-3 shadow-2xl"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-ink">
          <svg
            viewBox="0 0 400 500"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="bgFade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3A0110" />
                <stop offset="100%" stopColor="#180A0F" />
              </linearGradient>
            </defs>
            <rect width="400" height="500" fill="url(#bgFade)" />

            {[
              {
                d: "M20,140 C120,80 220,180 380,110",
                color: "#DC035A",
                w: 34,
                delay: 0.5,
              },
              {
                d: "M10,240 C140,300 260,180 390,230",
                color: "#025B47",
                w: 26,
                delay: 0.75,
              },
              {
                d: "M0,340 C110,290 260,380 400,320",
                color: "#FBF7F3",
                w: 16,
                delay: 1.0,
              },
              {
                d: "M30,420 C150,460 250,400 380,440",
                color: "#B21F47",
                w: 20,
                delay: 1.2,
              },
            ].map((s, i) => (
              <motion.path
                key={i}
                d={s.d}
                stroke={s.color}
                strokeWidth={s.w}
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.1, ease: easeOut, delay: s.delay }}
              />
            ))}
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.6 }}
            className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl bg-cream/95 px-5 py-4 backdrop-blur"
          >
            <div>
              <p className="font-display text-2xl font-semibold text-maroon-dark">
                +900
              </p>
              <p className="text-xs text-ink/60">projetos entregues</p>
            </div>
            <div className="flex gap-1.5">
              <span className="h-6 w-6 rounded-full bg-magenta" />
              <span className="h-6 w-6 rounded-full bg-emerald" />
              <span className="h-6 w-6 rounded-full bg-maroon" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: -6 }}
        transition={{ duration: 0.6, delay: 1.9, ease: easeOut }}
        className="absolute -right-4 top-8 hidden sm:flex items-center gap-2 rounded-2xl bg-cream px-4 py-3 shadow-xl animate-float"
      >
        <Star className="h-4 w-4 fill-magenta text-magenta" />
        <span className="text-xs font-semibold text-ink">4.9 de avaliação</span>
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pb-24 pt-8 sm:pt-10 mt-20">
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.05] mix-blend-overlay" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-emerald/20 blur-[120px]" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row lg:items-center lg:gap-12 lg:px-10">
        <div className="w-full lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-1.5 text-cream/80"
          >
            <PaintBucket className="h-3.5 w-3.5 text-magenta" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em]">
              Pintura de alto padrão
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
            className="balance font-display text-[2.75rem] font-medium leading-[1.05] text-cream sm:text-6xl lg:text-[3.4rem]"
          >
            Cada parede conta
            <br />
            <span className="italic text-magenta">a sua</span> transformação.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: easeOut }}
            className="mt-6 max-w-md text-lg leading-relaxed text-cream/70"
          >
            Pintura residencial e comercial com acabamento impecável, do
            planejamento à última demão. A Pintare cuida de cada detalhe para
            que o resultado pareça impossível de melhorar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: easeOut }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button variant="primary" size="default">
              Solicitar orçamento
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="default">
              Ver nossos trabalhos
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 flex items-center gap-6 text-cream/50"
          >
            <div className="h-px flex-1 bg-cream/15" />
            <span className="text-xs uppercase tracking-[0.2em]">
              @pintareacabamentos
            </span>
          </motion.div>
        </div>

        <div className="w-full lg:w-1/2">
          <HeroArt />
        </div>
      </div>

      <PaintDivider fill="#FBF7F3" />
    </section>
  );
}
