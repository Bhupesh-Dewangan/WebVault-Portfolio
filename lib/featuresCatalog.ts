export type CapabilityIconId =
  | "lock"
  | "shield"
  | "clock"
  | "fingerprint"
  | "calendar"
  | "mask"
  | "layers";

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: CapabilityIconId;
  tag?: string;
}

export interface FeatureGroup {
  id: string;
  title: string;
  summary: string;
  icon: CapabilityIconId;
  items: readonly {
    name: string;
    detail: string;
    note?: string;
  }[];
}

export const CORE_CAPABILITIES: readonly CapabilityItem[] = [
  {
    id: "pin-isolation",
    title: "Daily PIN vs Admin PIN Isolation",
    description:
      "Unlock websites quickly with a daily browsing PIN while keeping security rules reserved behind your Master PIN.",
    icon: "lock",
  },
  {
    id: "privacy-blur",
    title: "In-Page Blur or Full Lock Screen",
    description:
      "Cover open tabs behind adjustable frosted glass blur preserving scroll position, or block pages before loading.",
    icon: "shield",
  },
  {
    id: "timed-passes",
    title: "Timed Access Passes",
    description:
      "Grant 15-minute, 30-minute, 1-hour, or session passes that automatically relock on tab close or inactivity.",
    icon: "clock",
  },
  {
    id: "biometrics",
    title: "Windows Hello & Touch ID",
    description:
      "Use your device's built-in fingerprint, face, or hardware PIN to unlock sites and dashboard settings locally.",
    icon: "fingerprint",
  },
  {
    id: "schedules",
    title: "Schedules & Screen-Time Limits",
    description:
      "Lock chosen sites automatically during work hours or enforce daily minute caps with a one-time grace warning.",
    icon: "calendar",
  },
  {
    id: "camouflage",
    title: "Tab Camouflage & Panic Shortcut",
    description:
      "Disguise locked tab titles and favicons as workplace docs and relock every open pass instantly with Alt+Shift+L.",
    icon: "mask",
  },
] as const;

export const FLAGSHIP_FEATURES: readonly CapabilityItem[] = [
  {
    id: "flagship-tiers",
    title: "Three-Tier PIN Protection",
    description:
      "Keep a quick daily PIN for everyday websites, an optional custom PIN for sensitive accounts like banking or email, and an isolated Master PIN that only unlocks your settings dashboard.",
    icon: "lock",
    tag: "Core Security",
  },
  {
    id: "flagship-blur",
    title: "Frosted Privacy Blur Without Losing State",
    description:
      "Choose Light, Medium, or Heavy frosted blur to hide active pages instantly without discarding form inputs, scroll position, or URLs—or switch to full-page lock redirection anytime.",
    icon: "shield",
    tag: "Default Lock Mode",
  },
  {
    id: "flagship-camouflage",
    title: "Tab Camouflage & Smart Multi-Disguise",
    description:
      "Replace sensitive tab titles and favicons with neutral presets like Google Docs, Sheets, Wikipedia, or your own uploaded icon—rotating across multiple tabs automatically.",
    icon: "mask",
    tag: "Over-the-Shoulder",
  },
  {
    id: "flagship-duress",
    title: "Emergency Duress PIN Defense",
    description:
      "Configure a secondary emergency PIN for high-pressure situations. Entering it smoothly redirects to a neutral decoy site, opens a harmless decoy vault, or closes the tab quietly.",
    icon: "layers",
    tag: "Coercion Defense",
  },
] as const;

export const DETAILED_FEATURE_GROUPS: readonly FeatureGroup[] = [
  {
    id: "locking-timing",
    title: "Site Locking, Schedules & Screen Time",
    summary:
      "Flexible controls that adapt between strict lockdown, timed study blocks, and temporary breaks.",
    icon: "calendar",
    items: [
      {
        name: "Automatic Subdomain Coverage",
        detail:
          "Adding an apex domain such as youtube.com also covers m.youtube.com and music.youtube.com.",
      },
      {
        name: "Per-Site Policy Overrides",
        detail:
          "Customize unlock duration, lock mode, tab-switch relocking, or daily budgets for individual websites.",
      },
      {
        name: "Weekday, Weekend & Overnight Schedules",
        detail:
          "Enforce blocks during specific days and hours, including late-night windows crossing midnight (e.g. 22:00 to 06:00).",
      },
      {
        name: "Daily Minute Limits & Grace Pass",
        detail:
          "Show countdown warnings 5 minutes and 1 minute before daily time expires, with an optional 1–5 minute daily grace pass.",
      },
      {
        name: "Auto-Lock on Tab Close, Exit & Idle",
        detail:
          "Automatically expire temporary passes when closing a tab, exiting the browser, or stepping away (5m–30m idle timer).",
      },
      {
        name: "Timed Protection Snooze",
        detail:
          "Pause enforcement temporarily for a set snooze duration only after verifying your Master PIN.",
      },
    ],
  },
  {
    id: "privacy-shortcuts",
    title: "Privacy Defaults, Biometrics & Quick Controls",
    summary:
      "Built to keep browsing metadata on your device while staying fast to operate during daily work.",
    icon: "fingerprint",
    items: [
      {
        name: "Custom Icons & Lock-Screen Icon Hiding",
        detail:
          "Extracts site icons automatically by default, with local-only mode, per-site custom icon uploads, and lock-screen logo hiding when privacy matters.",
        note: "Privacy control",
      },
      {
        name: "On-Device Biometric Verification",
        detail:
          "Authenticate via Windows Hello or Apple Touch ID directly through your OS without sending credentials over the network.",
      },
      {
        name: "Global Panic Shortcut (Alt+Shift+L)",
        detail:
          "Press one keyboard shortcut on any tab to revoke all passes and immediately blur, lock, or jump to a safe page.",
      },
      {
        name: "Right-Click Menu Actions",
        detail:
          "Lock the active website, lock hyperlink targets, disguise tabs, or trigger Panic Lock straight from your browser's context menu.",
      },
      {
        name: "Brute-Force Attempt Cooldown",
        detail:
          "Repeated wrong PIN entries trigger escalating wait times from 15 seconds up to 5 minutes.",
      },
      {
        name: "Offline 16-Character Recovery Key",
        detail:
          "Generated locally during setup so you can reset a forgotten Master PIN offline or download a plain-text recovery kit.",
      },
    ],
  },
  {
    id: "tamper-portability",
    title: "Anti-Removal Shield, Activity & Backups",
    summary:
      "Tools to guard against bypassing rules and keep your configuration portable across setups.",
    icon: "shield",
    items: [
      {
        name: "Extension Settings Guard",
        detail:
          "Protects browser extension management and store removal pages behind your Master PIN.",
      },
      {
        name: "Incognito Bypass Warning",
        detail:
          "Checks whether private-window permission is active so Incognito tabs cannot silently bypass your locks.",
      },
      {
        name: "Opt-In Cookie Purge & Reason Logs",
        detail:
          "Optionally clear stored cookies on locked sites when tampering is detected (off by default) or trigger a manual wipe—every wipe logs its exact cause in Activity.",
      },
      {
        name: "Live Passes & 72-Hour Activity Log",
        detail:
          "Review active unlock passes, revoke individual domains on demand, and inspect recent unlock or tamper events (auto-pruned after 3 days).",
      },
      {
        name: "Clean Toolbar Icon Mode",
        detail:
          "Hide toolbar text status badges whenever you want a low-profile extension icon.",
      },
      {
        name: "Portable JSON Backup & Restore",
        detail:
          "Export and import your locked domains list and focus schedule cleanly as a local JSON file.",
      },
    ],
  },
] as const;
