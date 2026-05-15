"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { invitation } from "@/app/src/data/invitation";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center safari-bg overflow-hidden px-4">
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="Hero"
          fill
          className="object-cover opacity-40"
          priority
        />
      </div>

      <div className="absolute inset-0 bg-black/60" />

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-md"
      >
        <p className="uppercase tracking-[6px] text-sm text-[#d4af37] mb-4">
          1 ano
        </p>

        <h1 className="text-5xl leading-tight gold-glow font-bold mb-6">
          {invitation.babyName}
        </h1>

        <p className="text-zinc-300 text-lg leading-relaxed mb-8">
          Um ano de amor, descobertas e momentos inesquecíveis.
        </p>

        <a
          href={`https://wa.me/${invitation.whatsapp}?text=Olá! Estou confirmando presença no aniversário de 1 ano do ${invitation.babyName}.`}
          className="bg-[#d4af37] text-black px-8 py-4 rounded-full font-bold text-lg inline-block active:scale-95 transition"
        >
          Confirmar Presença
        </a>
      </motion.div>
    </section>
  );
}