"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "12+", label: "anos de experiência" },
  { value: "900+", label: "projetos concluídos" },
  { value: "100%", label: "materiais premium" },
];

export function About() {
  return (
    <section className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
            Sobre a Pintare
          </span>
          <h2 className="balance mt-5 font-display text-4xl font-medium leading-[1.15] text-maroon-dark sm:text-5xl">
            Acabamento é onde a qualidade fica visível.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="text-lg leading-relaxed text-ink/70">
            Há mais de uma década, a Pintare Acabamentos entrega pintura
            residencial e comercial com o rigor de quem entende que o detalhe é
            o que separa um serviço comum de um resultado memorável. Da escolha
            da tinta ao último retoque, cada etapa é planejada para durar — e
            para impressionar.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">
            Trabalhamos com equipes qualificadas, cronogramas cumpridos e um
            cuidado quase obsessivo com a limpeza e organização do ambiente
            durante toda a obra.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-maroon/10 pt-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
              >
                <p className="font-display text-3xl font-semibold text-magenta sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-ink/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
