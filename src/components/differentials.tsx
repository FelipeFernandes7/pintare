"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Gem,
  Clock,
  Zap,
  HeartHandshake,
  Sparkle,
} from "lucide-react";
import { PaintDivider } from "./paint-divider";

const differentials = [
  {
    icon: ShieldCheck,
    title: "Profissionais qualificados",
    desc: "Equipe treinada e experiente em cada etapa da obra.",
  },
  {
    icon: Gem,
    title: "Materiais de alta qualidade",
    desc: "Tintas e insumos selecionados para durabilidade real.",
  },
  {
    icon: Clock,
    title: "Entrega no prazo",
    desc: "Cronograma definido e cumprido do início ao fim.",
  },
  {
    icon: Zap,
    title: "Orçamento rápido",
    desc: "Resposta ágil para você decidir sem perder tempo.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento personalizado",
    desc: "Acompanhamento próximo, do orçamento à entrega.",
  },
  {
    icon: Sparkle,
    title: "Limpeza durante a obra",
    desc: "Ambiente organizado enquanto o trabalho acontece.",
  },
];

export function Differentials() {
  return (
    <section className="relative bg-maroon-dark py-24 sm:py-32">
      <PaintDivider fill="#5A0119" />
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.06] mix-blend-overlay" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta-light">
            Diferenciais
          </span>
          <h2 className="balance mt-5 font-display text-4xl font-medium text-cream sm:text-5xl">
            Por que escolher a Pintare.
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-cream/10 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((d, i) => {
            const Icon = d.icon;
            return (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="bg-maroon-dark p-8 transition-colors duration-300 hover:bg-maroon"
              >
                <Icon className="h-6 w-6 text-magenta-light" />
                <h3 className="mt-5 font-display text-lg font-semibold text-cream">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/60">
                  {d.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <PaintDivider fill="#FBF7F3" flip />
    </section>
  );
}
