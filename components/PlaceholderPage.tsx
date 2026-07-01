import Link from "next/link";

interface PlaceholderPageProps {
  badge: string;
  title: string;
  description: string;
  routePath: string;
}

const ROUTES = [
  { href: "/", label: "Home" },
  { href: "/webvault/feedback", label: "Feedback & Support" },
  { href: "/webvault/uninstall", label: "Uninstall Feedback" },
  { href: "/webvault/privacy", label: "Privacy Policy" },
] as const;

/** Reusable coming-soon placeholder shell for initial route setup. */
export function PlaceholderPage({
  badge,
  title,
  description,
  routePath,
}: PlaceholderPageProps) {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <nav className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-4 text-sm">
          <Link href="/" className="font-semibold tracking-tight">
            WebVault
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-zinc-600 dark:text-zinc-400">
            {ROUTES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  item.href === routePath
                    ? "font-medium text-zinc-950 dark:text-zinc-50"
                    : "hover:text-zinc-950 dark:hover:text-zinc-50"
                }
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-16">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
          <span className="inline-block rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            {badge}
          </span>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
          <p className="mt-6 font-mono text-xs text-zinc-500 dark:text-zinc-500">
            Route: {routePath}
          </p>
        </div>
      </main>
    </div>
  );
}
