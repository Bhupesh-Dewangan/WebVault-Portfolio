"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  ChromeIcon,
  EdgeIcon,
  FirefoxIcon,
  OperaIcon,
} from "@/components/Icons";
import {
  resolveInstallTarget,
  useDetectedBrowser,
  type SupportedBrowser,
} from "@/lib/browserStore";

export function BrowserBrandIcon({
  browser,
  className = "h-4 w-4 shrink-0",
}: {
  browser: SupportedBrowser;
  className?: string;
}) {
  switch (browser) {
    case "edge":
      return <EdgeIcon className={className} />;
    case "opera":
      return <OperaIcon className={className} />;
    case "firefox":
      return <FirefoxIcon className={className} />;
    default:
      return <ChromeIcon className={className} />;
  }
}

interface InstallCtaButtonProps {
  className: string;
  iconClassName?: string;
  showArrow?: boolean;
}

/**
 * Renders an adaptive "Add to Chrome / Edge / Opera / Firefox" CTA button
 * driven by NEXT_PUBLIC_STORE_*_URL environment variables.
 */
export function InstallCtaButton({
  className,
  iconClassName = "h-4 w-4 shrink-0",
  showArrow = false,
}: InstallCtaButtonProps) {
  const detected = useDetectedBrowser();
  const target = resolveInstallTarget(detected);

  const content = (
    <>
      <BrowserBrandIcon browser={target.browser} className={iconClassName} />
      <span>{target.label}</span>
      {showArrow && <ArrowRightIcon className="h-4 w-4 shrink-0" />}
    </>
  );

  if (target.isExternal) {
    return (
      <a
        href={target.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={target.href} className={className}>
      {content}
    </Link>
  );
}
