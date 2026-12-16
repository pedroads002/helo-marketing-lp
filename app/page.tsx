import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ProblemFunnel } from "@/components/ProblemFunnel";
import { RecognitionCards } from "@/components/RecognitionCards";
import { HowItWorks } from "@/components/HowItWorks";
import { Differentiator } from "@/components/Differentiator";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Reveal>
        <ProblemFunnel />
      </Reveal>
      <Reveal>
        <RecognitionCards />
      </Reveal>
      <Reveal>
        <HowItWorks />
      </Reveal>
      <Reveal>
        <Differentiator />
      </Reveal>
      <Reveal>
        <Faq />
      </Reveal>
      <Reveal>
        <FinalCta />
      </Reveal>
      <Footer />
    </main>
  );
}
