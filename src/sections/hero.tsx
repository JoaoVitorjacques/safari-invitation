"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function Hero() {

  const targetDate = new Date("2026-06-07T17:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {

    const interval = setInterval(() => {

      const now = new Date().getTime();

      const distance = targetDate - now;

      if (distance <= 0) {
        clearInterval(interval);
        return;
      }

      const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
      );

      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
      );

      const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
      );

      const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
      );

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });

    }, 1000);

    return () => clearInterval(interval);

  }, [targetDate]);

  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* IMAGEM */}
      <Image
        src="/hero.jpg"
        alt="Ravi Lucca"
        fill
        priority
        className="object-cover scale-110 brightness-[0.45]"
      />

      {/* OVERLAYS */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-[#0c0a09]" />

      {/* LUZ */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/20 blur-[120px]" />

      {/* CONTEÚDO */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6">

        <p className="uppercase tracking-[8px] text-[#d4af37] text-sm mb-6">
          1 ANO DE
        </p>

        <h1 className="text-5xl md:text-7xl font-black text-[#f8e7a1] gold-glow mb-6">
          Ravi Lucca
        </h1>

        <p className="text-zinc-200 text-lg leading-8 max-w-md mb-10">
          Um ano de amor, descobertas e momentos
          inesquecíveis ao lado da nossa maior aventura.
        </p>

        {/* CONTADOR */}
        <div className="grid grid-cols-4 gap-3 w-full max-w-md mb-10">

          <div className="glass rounded-2xl py-4">
            <h2 className="text-3xl font-bold text-[#d4af37]">
              {timeLeft.days}
            </h2>

            <p className="text-xs mt-1 text-zinc-300">
              DIAS
            </p>
          </div>

          <div className="glass rounded-2xl py-4">
            <h2 className="text-3xl font-bold text-[#d4af37]">
              {timeLeft.hours}
            </h2>

            <p className="text-xs mt-1 text-zinc-300">
              HORAS
            </p>
          </div>

          <div className="glass rounded-2xl py-4">
            <h2 className="text-3xl font-bold text-[#d4af37]">
              {timeLeft.minutes}
            </h2>

            <p className="text-xs mt-1 text-zinc-300">
              MIN
            </p>
          </div>

          <div className="glass rounded-2xl py-4">
            <h2 className="text-3xl font-bold text-[#d4af37]">
              {timeLeft.seconds}
            </h2>

            <p className="text-xs mt-1 text-zinc-300">
              SEG
            </p>
          </div>

        </div>

        {/* BOTÃO */}
        <a
          href="https://wa.me/5581999999999"
          className="bg-gradient-to-r from-[#d4af37] to-[#f6d365] text-black font-black px-10 py-5 rounded-full w-full max-w-md text-lg shadow-[0_0_40px_rgba(212,175,55,.35)]"
        >
          Confirmar Presença
        </a>

      </div>

    </section>
  );
}