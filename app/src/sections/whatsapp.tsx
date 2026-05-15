import { invitation } from "@/app/src/data/invitation";

export function WhatsappSection() {
  return (
    <section className="px-6 py-20 text-center">
      <h2 className="text-4xl gold-glow mb-6">
        Sua presença é especial
      </h2>

      <p className="text-zinc-400 mb-8">
        Confirme sua presença conosco.
      </p>

      <a
        href={`https://wa.me/${invitation.whatsapp}?text=Olá! Estou confirmando presença no aniversário de 1 ano do ${invitation.babyName}.`}
        className="bg-[#d4af37] text-black px-10 py-5 rounded-full font-bold text-lg inline-block"
      >
        Confirmar no WhatsApp
      </a>
    </section>
  );
}