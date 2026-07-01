import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Uninstall Feedback",
  description: "Share why you uninstalled WebVault so we can improve it.",
};

export default function WebVaultUninstallPage() {
  return (
    <PlaceholderPage
      badge="Coming Soon"
      title="WebVault Uninstall Feedback"
      description="Thank you for trying WebVault. The uninstall feedback form is coming soon and will allow you to send feedback directly to the developer."
      routePath="/webvault/uninstall"
    />
  );
}
