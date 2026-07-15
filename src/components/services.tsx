"use client";

import { motion } from "framer-motion";
import {
  Home,
  Building2,
  PaintRoller,
  Sun,
  Layers,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Pintura residencial",
    description:
      "Casas e apartamentos com acabamento uniforme, cores fiéis e proteção duradoura.",
  },
  {
    icon: Building2,
    title: "Pintura comercial",
    description:
      "Lojas, escritórios e fachadas com cronograma pensado para não parar sua operação.",
  },
  {
    icon: PaintRoller,
    title: "Pintura interna",
    description:
      "Ambientes internos com precisão de corte, texturas planas e acabamento sedoso.",
  },
  {
    icon: Sun,
    title: "Pintura externa",
    description:
      "Tintas resistentes a intempéries, com preparo correto de superfície e vedação.",
  },
  {
    icon: Layers,
    title: "Texturas",
    description:
      "Grafiatos, efeitos e relevos aplicados com técnica para dar personalidade ao espaço.",
  },
  {
    icon: Sparkles,
    title: "Acabamentos especiais",
    description:
      "Efeitos decorativos, metálicos e patinados para projetos que pedem exclusividade.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

export function Services() {
  return (
    <section id="servicos" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
            Serviços
          </span>
          <h2 className="balance mt-5 font-display text-4xl font-medium text-maroon-dark sm:text-5xl">
            Uma solução completa para cada superfície.
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-3xl border border-maroon/10 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-magenta/0 transition-colors duration-500 group-hover:bg-magenta/10" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon-dark text-cream transition-colors duration-300 group-hover:bg-magenta">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="relative mt-6 font-display text-xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="relative mt-3 text-[0.95rem] leading-relaxed text-ink/60">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
