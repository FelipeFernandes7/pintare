"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const items = [
  {
    title: "Residência Alto Padrão",
    tag: "Pintura interna",
    gradient: "from-maroon-dark via-maroon to-magenta",
  },
  {
    title: "Fachada Comercial",
    tag: "Pintura externa",
    gradient: "from-emerald-dark via-emerald to-emerald-light",
  },
  {
    title: "Sala de Estar",
    tag: "Textura",
    gradient: "from-magenta-dark via-magenta to-magenta-light",
  },
  {
    title: "Escritório Corporativo",
    tag: "Pintura comercial",
    gradient: "from-ink via-maroon-dark to-maroon",
  },
  {
    title: "Cobertura Duplex",
    tag: "Acabamento especial",
    gradient: "from-maroon via-magenta-dark to-maroon-dark",
  },
  {
    title: "Loja de Varejo",
    tag: "Pintura comercial",
    gradient: "from-emerald via-emerald-dark to-ink",
  },
];

export function Gallery() {
  return (
    <section id="galeria" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
              Galeria
            </span>
            <h2 className="balance mt-5 max-w-lg font-display text-4xl font-medium text-maroon-dark sm:text-5xl">
              Trabalhos que falam por si.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-ink/60">
            Uma amostra dos ambientes transformados pela nossa equipe —
            residenciais e comerciais.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group relative aspect-4/5 cursor-pointer overflow-hidden rounded-3xl"
            >
              <div
                className={`absolute inset-0 bg-linear-to-br ${it.gradient} transition-transform duration-700 ease-out group-hover:scale-110`}
              />
              <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/30" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 opacity-90 transition-transform duration-500 group-hover:translate-y-0">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-cream/70">
                  {it.tag}
                </p>
                <div className="mt-1 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-cream">
                    {it.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 -translate-x-2 text-cream opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
