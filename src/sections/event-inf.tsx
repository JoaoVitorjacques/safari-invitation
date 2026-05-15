import {
  CalendarDays,
  Clock3,
  MapPin,
  Crown
} from "lucide-react";

export function Info() {
  return (
    <section className="px-6 py-24 bg-[#0c0a09]">

      <div className="max-w-4xl mx-auto glass rounded-[32px] p-10">

        <h2 className="text-center text-4xl font-black text-[#f8e7a1] gold-glow mb-14">
          Informações da Festa
        </h2>

        <div className="grid grid-cols-2 gap-8">

          <div className="text-center">
            <CalendarDays
              className="mx-auto mb-4 text-[#d4af37]"
              size={38}
            />

            <p className="text-zinc-400 mb-2">
              Data
            </p>

            <h3 className="text-xl font-bold">
              07 Junho 2026
            </h3>
          </div>

          <div className="text-center">
            <Clock3
              className="mx-auto mb-4 text-[#d4af37]"
              size={38}
            />

            <p className="text-zinc-400 mb-2">
              Hora
            </p>

            <h3 className="text-xl font-bold">
              17:00
            </h3>
          </div>

          <div className="text-center">
            <MapPin
              className="mx-auto mb-4 text-[#d4af37]"
              size={38}
            />

            <p className="text-zinc-400 mb-2">
              Local
            </p>

            <h3 className="text-xl font-bold">
              Espaço Vera Eventos - Rua Paulista N°628
            </h3>
          </div>

          <div className="text-center">
            <Crown
              className="mx-auto mb-4 text-[#d4af37]"
              size={38}
            />

            <p className="text-zinc-400 mb-2">
              Tema
            </p>

            <h3 className="text-xl font-bold">
              Rei Leão
            </h3>
          </div>

        </div>

      </div>

    </section>
  );
}