import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { SecurityArchitectureSection } from "@/components/SecurityArchitectureSection";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "WebVault — Local Website Locker & Privacy Extension",
  description:
    "Protect websites locally with 3-tier PIN security, Windows Hello / Touch ID biometrics, timed access passes, and automated focus schedules—with zero tracking.",
};

export default function HomePage() {
  return (
    <SiteShell activePath="/">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <SecurityArchitectureSection />
      <FaqSection />
    </SiteShell>
  );
}
