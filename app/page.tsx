import { Hero } from "@/src/sections/hero";
import { Story } from "@/src/sections/story";
import { Info } from "@/src/sections/event-inf";
import { Footer } from "@/src/sections/footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-[#0c0a09]">

      <Hero />

      <Story />

      <Info />

      <Footer />

    </main>
  );
}