import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Services from "@/components/Services";
import UseCasesSection from "@/components/UseCases";
import Testimonials from "@/components/Testimonials";
import Process from "@/components/Process";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services />
      <UseCasesSection />
      <Testimonials />
      <Process />
      <CTASection />
    </>
  );
}
