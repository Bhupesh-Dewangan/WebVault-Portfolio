import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Portfolio & WebVault Home",
  description: "Portfolio and official home for the WebVault browser extension.",
};

export default function HomePage() {
  return (
    <PlaceholderPage
      badge="Coming Soon"
      title="WebVault & Portfolio"
      description="This site is currently under construction. Full portfolio, WebVault extension documentation, and interactive support tools will be available here soon."
      routePath="/"
    />
  );
}
