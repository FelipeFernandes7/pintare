"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Marina Alves",
    role: "Residência particular",
    quote:
      "A equipe foi extremamente cuidadosa com os móveis e o acabamento ficou impecável. Parece até outra casa.",
  },
  {
    name: "Ricardo Nunes",
    role: "Loja comercial",
    quote:
      "Cumpriram o prazo combinado sem atrasar um único dia e não paramos o funcionamento da loja em nenhum momento.",
  },
  {
    name: "Fernanda Costa",
    role: "Apartamento reformado",
    quote:
      "Indiquei para toda a minha família. Atenção aos detalhes e organização que eu nunca tinha visto em uma obra.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
            Depoimentos
          </span>
          <h2 className="balance mt-5 font-display text-4xl font-medium text-maroon-dark sm:text-5xl">
            Quem contratou, recomenda.
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative rounded-3xl border border-maroon/10 bg-white p-8 shadow-sm"
            >
              <svg
                className="absolute right-7 top-7 h-8 w-8 text-magenta/15"
                viewBox="0 0 32 32"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M9.4 20.6c-2.1 0-3.9-.7-5.2-2.1-1.3-1.4-2-3.2-2-5.4 0-2.4.8-4.7 2.4-6.8C6.2 4.2 8.4 2.5 11.2 1.2l1.6 2.6c-2 1-3.6 2.2-4.7 3.6-1.1 1.4-1.7 2.7-1.9 4 .5-.2 1-.3 1.6-.3 1.6 0 3 .5 4 1.6 1.1 1.1 1.6 2.5 1.6 4.1 0 1.7-.6 3.1-1.7 4.2-1.1 1.1-2.5 1.6-4.3 1.6zm16 0c-2.1 0-3.9-.7-5.2-2.1-1.3-1.4-2-3.2-2-5.4 0-2.4.8-4.7 2.4-6.8 1.6-2.1 3.8-3.8 6.6-5.1l1.6 2.6c-2 1-3.6 2.2-4.7 3.6-1.1 1.4-1.7 2.7-1.9 4 .5-.2 1-.3 1.6-.3 1.6 0 3 .5 4 1.6 1.1 1.1 1.6 2.5 1.6 4.1 0 1.7-.6 3.1-1.7 4.2-1.1 1.1-2.5 1.6-4.3 1.6z" />
              </svg>

              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-magenta text-magenta" />
                ))}
              </div>

              <p className="mt-5 text-[0.95rem] leading-relaxed text-ink/70">
                “{t.quote}”
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-maroon/10 pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon-dark font-display text-sm font-semibold text-cream">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink/50">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
