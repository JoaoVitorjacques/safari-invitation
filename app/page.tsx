import { Hero } from "@/app/src/sections/hero";
import { Story } from "@/app/src/sections/story";
import { Gallery } from "@/app/src/sections/gallery";
import { EventInfo } from "@/app/src/sections/event-inf";
import { WhatsappSection } from "@/app/src/sections/whatsapp";
import { Messages } from "@/app/src/sections/messages";
import { Footer } from "@/app/src/sections/footer";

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