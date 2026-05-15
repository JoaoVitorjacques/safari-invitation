"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

const months = [
  "1 Mês",
  "2 Meses",
  "3 Meses",
  "4 Meses",
  "5 Meses",
  "6 Meses",
  "7 Meses",
  "8 Meses",
  "9 Meses",
  "10 Meses",
  "11 Meses",
  "12 Meses",
];

export function Gallery() {
  return (
    <section className="py-24 px-4">
      <h2 className="text-4xl text-center gold-glow mb-12">
        O Ciclo de 1 Ano
      </h2>

      <Swiper
        spaceBetween={16}
        slidesPerView={1.2}
      >
        {months.map((month, index) => (
          <SwiperSlide key={index}>
            <div className="glass rounded-[28px] overflow-hidden border border-[#d4af37]/30">
              <div className="relative h-[320px]">
                <Image
                  src={`/month${index + 1}.jpg`}
                  alt={month}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className="text-2xl text-[#d4af37] mb-2">
                  {month}
                </h3>

                <p className="text-zinc-400">
                  Um momento inesquecível dessa jornada.
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}