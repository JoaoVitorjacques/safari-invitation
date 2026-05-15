"use client";

import { motion } from "framer-motion";

export function Story() {
  return (
    <section className="px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-xl mx-auto text-center"
      >
        <h2 className="text-4xl gold-glow mb-8">
          O primeiro ciclo
        </h2>

        <p className="text-zinc-300 leading-8 text-lg">
          Foram 12 meses de descobertas, primeiros sorrisos,
          abraços apertados e amor infinito. Cada instante foi
          uma aventura única, iluminando nossas vidas de uma
          forma impossível de explicar.
        </p>
      </motion.div>
    </section>
  );
}