import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Products } from "@/components/products";
import { Quality } from "@/components/quality";
import { Marquee } from "@/components/marquee";
import { Popular } from "@/components/popular";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { ChatAyuda } from "@/components/chat-ayuda";

export default function Home() {
  return (
    <main className="min-h-screen bg-tinta">
      <Header />
      <Hero />
      <Marquee />
      <Products />
      <Quality />
      <Popular />
      <Contact />
      <Footer />
      <ChatAyuda />
    </main>
  );
}
