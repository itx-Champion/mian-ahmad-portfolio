import { About } from "@/components/About";
import { Assistant } from "@/components/Assistant";
import { Automations } from "@/components/Automations";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LiveDemo } from "@/components/LiveDemo";
import { Nav } from "@/components/Nav";
import { Services } from "@/components/Services";
import { Stack } from "@/components/Stack";
import { Stats } from "@/components/Stats";
import { Tunnel } from "@/components/Tunnel";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <LiveDemo />
        <Services />
        <Automations />
        <Stack />
        <Tunnel />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
      <Assistant />
    </>
  );
}
