import {
  BeanDivider,
  DecorStyles,
  GrainOverlay,
  HeroDecor,
} from "@/components/coffee-decor";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Menu } from "@/components/menu";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <DecorStyles />
      <GrainOverlay />
      <Header />
      <main>
        <div className="relative isolate overflow-hidden">
          <Hero />
          <HeroDecor />
        </div>
        <BeanDivider className="bg-[#F3E9DC]" />
        <Menu />
        <BeanDivider className="bg-[#F3E9DC]" />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
