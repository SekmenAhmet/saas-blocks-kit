import { HeroSection } from "@/components/blocks/HeroSection";
import { LogosSection } from "@/components/blocks/LogosSection";
import { FeaturesGrid } from "@/components/blocks/FeaturesGrid";
import { BentoGrid } from "@/components/blocks/BentoGrid";
import { HowItWorks } from "@/components/blocks/HowItWorks";
import { PricingSection } from "@/components/blocks/PricingSection";
import { TestimonialsSection } from "@/components/blocks/TestimonialsSection";
import { FAQSection } from "@/components/blocks/FAQSection";
import { CTASection } from "@/components/blocks/CTASection";
import { FooterSection } from "@/components/blocks/FooterSection";
import { Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-lg">FlowSync</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Features", "Pricing", "Integrations", "Docs"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-white/50 hover:text-white text-sm transition-colors duration-150"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="text-white/50 hover:text-white text-sm transition-colors hidden sm:block"
          >
            Sign in
          </a>
          <a
            href="#"
            className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200"
          >
            Get started
          </a>
        </div>
      </nav>

      {/* Sections */}
      <HeroSection />
      <LogosSection />
      <FeaturesGrid />
      <BentoGrid />
      <HowItWorks />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <FooterSection />
    </div>
  );
}
