import { About } from "@/components/about";
import { CTAFinal } from "@/components/cta-final";
import { Differentials } from "@/components/differentials";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <About />
      <Services />
      <Differentials />
      <Gallery />
      <Testimonials />
      <CTAFinal />
      <Footer />
    </main>
  );
}
