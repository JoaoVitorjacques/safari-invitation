export function Messages() {
  return (
    <section className="px-6 py-24">
      <div className="glass rounded-[32px] p-8 max-w-xl mx-auto">
        <h2 className="text-4xl gold-glow text-center mb-8">
          Recados
        </h2>

        <textarea
          placeholder="Deixe uma mensagem especial..."
          className="w-full h-40 bg-black/30 border border-[#d4af37]/20 rounded-2xl p-4 outline-none resize-none"
        />

        <button className="w-full mt-6 bg-[#d4af37] text-black py-4 rounded-full font-bold">
          Enviar Mensagem
        </button>
      </div>
    </section>
  );
}