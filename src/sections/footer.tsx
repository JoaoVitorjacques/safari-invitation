import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative h-[500px] flex items-center justify-center text-center overflow-hidden">
      <Image
        src="/footer.jpg"
        alt="Footer"
        fill
        className="object-cover opacity-30"
      />

      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 px-6">
        <h2 className="text-4xl gold-glow mb-6">
          Obrigado por fazer parte
          dessa história.
        </h2>

        <p className="text-zinc-300">
          Cada momento será eternamente especial.
        </p>
      </div>
    </footer>
  );
}