import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the WebVault browser extension.",
};

export default function WebVaultPrivacyPage() {
  return (
    <PlaceholderPage
      badge="Coming Soon"
      title="WebVault Privacy Policy"
      description="The full WebVault Privacy Policy is coming soon. WebVault stores extension settings and protection data locally in your browser."
      routePath="/webvault/privacy"
    />
  );
}
