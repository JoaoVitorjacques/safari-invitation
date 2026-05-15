import { CalendarDays, Clock3, MapPin, Crown } from "lucide-react";
import { invitation } from "@/app/src/data/invitation";

export function EventInfo() {
  return (
    <section className="px-6 py-24">
      <div className="glass rounded-[32px] p-8 max-w-xl mx-auto">
        <h2 className="text-4xl text-center gold-glow mb-10">
          Informações
        </h2>

        <div className="space-y-8">
          <div className="flex gap-4">
            <CalendarDays className="text-[#d4af37]" />
            <div>
              <p className="text-zinc-400">Data</p>
              <h3>{invitation.date}</h3>
            </div>
          </div>

          <div className="flex gap-4">
            <Clock3 className="text-[#d4af37]" />
            <div>
              <p className="text-zinc-400">Hora</p>
              <h3>{invitation.hour}</h3>
            </div>
          </div>

          <div className="flex gap-4">
            <MapPin className="text-[#d4af37]" />
            <div>
              <p className="text-zinc-400">Local</p>
              <h3>{invitation.location}</h3>
            </div>
          </div>

          <div className="flex gap-4">
            <Crown className="text-[#d4af37]" />
            <div>
              <p className="text-zinc-400">Tema</p>
              <h3>{invitation.theme}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}