import { Hero } from "@/components/landing/Hero";
import { ProblemSolution } from "@/components/landing/ProblemSolution";
import { ProductShowcase } from "@/components/landing/ProductShowcase";
import { CTASection } from "@/components/landing/CTASection";

export default function LandingPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <Hero />
      <ProblemSolution />
      <ProductShowcase />
      <CTASection />
    </div>
  );
}
