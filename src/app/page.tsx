import { Hero } from "@/src/sections/hero";
import { Story } from "@/src/sections/story";
import { Gallery } from "@/src/sections/gallery";
import { EventInfo } from "@/src/sections/event-inf";
import { WhatsappSection } from "@/src/sections/whatsapp";
import { Messages } from "@/src/sections/messages";
import { Footer } from "@/src/sections/footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Story />
      <Gallery />
      <EventInfo />
      <WhatsappSection />
      <Messages />
      <Footer />
    </main>
  );
}