import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Feedback & Support",
  description: "Contact support, report a bug, or suggest a feature for WebVault.",
};

export default function WebVaultFeedbackPage() {
  return (
    <PlaceholderPage
      badge="Coming Soon"
      title="WebVault Feedback & Support"
      description="The direct feedback, bug report, and support request form for WebVault is coming soon."
      routePath="/webvault/feedback"
    />
  );
}
